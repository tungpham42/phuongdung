import type {
  Handler,
  HandlerEvent,
  HandlerResponse,
} from "@netlify/functions";
import type { DecodedIdToken } from "firebase-admin/auth";
import { adminAuth } from "./firebase";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export interface AdminContext {
  event: HandlerEvent;
  method: string;
  query: Record<string, string | undefined>;
  body: any; // parsed JSON when Content-Type is application/json, raw string otherwise
  user: DecodedIdToken;
}

type AdminHandler = (ctx: AdminContext) => Promise<unknown>;

const json = (
  statusCode: number,
  data: unknown,
  headers: Record<string, string> = {},
): HandlerResponse => ({
  statusCode,
  headers: { "Content-Type": "application/json", ...headers },
  body: JSON.stringify(data),
});

/** Lets a handler return its own { statusCode, body } (e.g. a 201) instead of plain data. */
const isResponse = (v: unknown): v is HandlerResponse =>
  !!v &&
  typeof v === "object" &&
  "statusCode" in v &&
  typeof (v as any).statusCode === "number";

function parseBody(event: HandlerEvent) {
  if (!event.body) return undefined;
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : event.body;
  if ((event.headers["content-type"] || "").includes("application/json")) {
    try {
      return JSON.parse(raw);
    } catch {
      throw new HttpError(400, "Dữ liệu JSON không hợp lệ");
    }
  }
  return raw;
}

/**
 * Wraps a handler with: method allow-list, Firebase ID-token check,
 * `admin` custom-claim check, JSON response and error mapping.
 */
export function withAdmin(methods: string[], handler: AdminHandler): Handler {
  return async (event) => {
    try {
      if (!methods.includes(event.httpMethod)) {
        return json(
          405,
          { error: "Phương thức không được phép" },
          { Allow: methods.join(", ") },
        );
      }
      const token = event.headers.authorization?.replace(/^Bearer\s+/i, "");
      if (!token) throw new HttpError(401, "Thiếu mã xác thực");

      let user: DecodedIdToken;
      try {
        user = await adminAuth.verifyIdToken(token);
      } catch {
        throw new HttpError(401, "Mã xác thực không hợp lệ hoặc đã hết hạn");
      }
      if (user.admin !== true) throw new HttpError(403, "Không có quyền quản trị");

      const result = await handler({
        event,
        method: event.httpMethod,
        query: event.queryStringParameters ?? {},
        body: parseBody(event),
        user,
      });
      return isResponse(result) ? result : json(200, result ?? { ok: true });
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500;
      if (status === 500) console.error(e);
      return json(status, {
        error: status === 500 ? "Lỗi máy chủ" : (e as Error).message,
      });
    }
  };
}
