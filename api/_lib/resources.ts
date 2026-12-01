import { HttpError } from './http';

type FieldType = 'string' | 'number' | 'boolean' | 'image' | readonly string[]; // array = enum

export interface ResourceConfig {
  collection: string;
  /** Only these fields are ever written. Anything else in the body is dropped. */
  fields: Record<string, FieldType>;
  required?: string[];
}

// Keep in sync with `Category` in src/data.ts
export const CATEGORIES = ['Bún bò', 'Ăn kèm', 'Đồ uống'] as const;

export const resources: Record<string, ResourceConfig> = {
  dishes: {
    collection: 'dishes',
    fields: {
      name: 'string',
      description: 'string',
      category: CATEGORIES,
      price: 'number',
      spicy: 'boolean',
      signature: 'boolean',
      available: 'boolean',
      order: 'number',
      image: 'image',
    },
    required: ['name', 'category', 'price'],
  },
};

/** Single document site/shop — mirrors SHOP in src/shop.ts (tel + map are derived on the client). */
export const shopConfig: ResourceConfig = {
  collection: 'site',
  fields: {
    name: 'string',
    address: 'string',
    phone: 'string',
    hours: 'string',
    openHour: 'number',
    closeHour: 'number',
    email: 'string',
    zalo: 'string',
    facebook: 'string',
    instagram: 'string',
    tiktok: 'string',
  },
  required: ['name', 'address', 'phone'],
};

export function getResource(name: unknown): ResourceConfig {
  const cfg = typeof name === 'string' ? resources[name] : undefined;
  if (!cfg) throw new HttpError(404, 'Unknown resource');
  return cfg;
}

export function sanitize(cfg: ResourceConfig, body: unknown): Record<string, unknown> {
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Invalid body');
  const input = body as Record<string, unknown>;
  const out: Record<string, unknown> = {};

  for (const [key, type] of Object.entries(cfg.fields)) {
    const v = input[key];
    if (v === undefined) continue;

    if (typeof type !== 'string') {
      if (typeof v !== 'string' || !(type as readonly string[]).includes(v))
        throw new HttpError(400, `${key} must be one of: ${(type as readonly string[]).join(', ')}`);
      out[key] = v;
      continue;
    }

    switch (type) {
      case 'string':
        if (typeof v !== 'string') throw new HttpError(400, `${key} must be a string`);
        out[key] = v.trim().slice(0, 5000);
        break;
      case 'number': {
        const n = Number(v);
        if (!Number.isFinite(n)) throw new HttpError(400, `${key} must be a number`);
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
          throw new HttpError(400, `${key}.url must be an https URL`);
        // publicId is '' for images that live outside Cloudinary (e.g. the seeded Wikimedia photos)
        if (typeof img.publicId !== 'string') throw new HttpError(400, `${key}.publicId must be a string`);
        out[key] = { url: img.url, publicId: img.publicId };
        break;
      }
    }
  }
  for (const key of cfg.required ?? []) {
    if (out[key] === undefined || out[key] === '' || out[key] === null)
      throw new HttpError(400, `${key} is required`);
  }
  return out;
}
