import { HttpError } from './http';

type FieldType = 'string' | 'number' | 'boolean' | 'image' | readonly string[]; // array = enum

export interface ResourceConfig {
  collection: string;
  /** Only these fields are ever written. Anything else in the body is dropped. */
  fields: Record<string, FieldType>;
  required?: string[];
}

// Keep in sync with `Category` in src/data.ts
export const CATEGORIES = ['Bún bò', 'Đồ uống'] as const;

export const resources: Record<string, ResourceConfig> = {
  dishes: {
    collection: 'dishes',
    fields: {
      name: 'string',
      description: 'string',
      category: CATEGORIES,
      price: 'number',
      signature: 'boolean',
      available: 'boolean',
      order: 'number',
      image: 'image',
    },
    required: ['name', 'category', 'price'],
  },
};

/** Single document site/shop — mirrors Shop in src/shop.ts (tel, geo and map links are derived on the client). */
export const shopConfig: ResourceConfig = {
  collection: 'site',
  fields: {
    name: 'string',
    address: 'string',
    phone: 'string',
    hours: 'string',
    openHour: 'number',
    closeHour: 'number',
    latitude: 'number',
    longitude: 'number',
    email: 'string',
    zalo: 'string',
    facebook: 'string',
    instagram: 'string',
    tiktok: 'string',
    shopeeFood: 'string',
    grabFood: 'string',
  },
  required: ['name', 'address', 'phone'],
};

export function getResource(name: unknown): ResourceConfig {
  const cfg = typeof name === 'string' ? resources[name] : undefined;
  if (!cfg) throw new HttpError(404, 'Không tìm thấy loại dữ liệu');
  return cfg;
}

export function sanitize(cfg: ResourceConfig, body: unknown): Record<string, unknown> {
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Dữ liệu gửi lên không hợp lệ');
  const input = body as Record<string, unknown>;
  const out: Record<string, unknown> = {};

  for (const [key, type] of Object.entries(cfg.fields)) {
    const v = input[key];
    if (v === undefined) continue;

    if (typeof type !== 'string') {
      if (typeof v !== 'string' || !(type as readonly string[]).includes(v))
        throw new HttpError(400, `Trường ${key} phải là một trong các giá trị: ${(type as readonly string[]).join(', ')}`);
      out[key] = v;
      continue;
    }

    switch (type) {
      case 'string':
        if (typeof v !== 'string') throw new HttpError(400, `Trường ${key} phải là chuỗi ký tự`);
        out[key] = v.trim().slice(0, 5000);
        break;
      case 'number': {
        const n = Number(v);
        if (!Number.isFinite(n)) throw new HttpError(400, `Trường ${key} phải là số`);
        out[key] = n;
        break;
      }
      case 'boolean':
        out[key] = Boolean(v);
        break;
      case 'image': {
        if (v === null) { out[key] = null; break; }
        const img = v as { url?: unknown; publicId?: unknown };
        if (typeof img.url !== 'string' || !img.url.startsWith('https://'))
          throw new HttpError(400, `Trường ${key}.url phải là liên kết https`);
        // publicId is '' for images that live outside Cloudinary (e.g. the seeded Wikimedia photos)
        if (typeof img.publicId !== 'string') throw new HttpError(400, `Trường ${key}.publicId phải là chuỗi ký tự`);
        out[key] = { url: img.url, publicId: img.publicId };
        break;
      }
    }
  }
  for (const key of cfg.required ?? []) {
    if (out[key] === undefined || out[key] === '' || out[key] === null)
      throw new HttpError(400, `Trường ${key} là bắt buộc`);
  }
  return out;
}
