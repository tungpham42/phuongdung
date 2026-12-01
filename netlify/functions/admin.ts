import type { Handler } from "@netlify/functions";
import byId from "../../api/admin/[resource]/[id]";
import list from "../../api/admin/[resource]/index";
import cloudinarySign from "../../api/admin/cloudinary-sign";
import shop from "../../api/admin/shop";

/**
 * Single entry point for /api/admin/*. Netlify names a function after its file,
 * so it cannot map nested or [param] paths by itself; this routes them to api/admin.
 */
export const handler: Handler = async (event, context) => {
  // event.path is either the public /api/admin/... URL or the rewritten function URL
  const path = event.path.replace(
    /^\/(api|\.netlify\/functions)\/admin\/?/,
    "",
  );
  const [resource, id, ...rest] = path.split("/").filter(Boolean);

  let route: Handler | undefined;
  const params: Record<string, string> = {};
  if (resource && !rest.length) {
    if (!id && resource === "shop") route = shop;
    else if (!id && resource === "cloudinary-sign") route = cloudinarySign;
    else {
      route = id ? byId : list;
      params.resource = resource;
      if (id) params.id = decodeURIComponent(id);
    }
  }

  const response = route
    ? await route(
        {
          ...event,
          queryStringParameters: { ...event.queryStringParameters, ...params },
        },
        context,
        () => {},
      )
    : undefined;

  return (
    response ?? {
      statusCode: 404,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Không tìm thấy" }),
    }
  );
};
