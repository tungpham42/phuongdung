import { FieldValue } from 'firebase-admin/firestore';
import { destroyImage } from '../../_lib/cloudinary';
import { db } from '../../_lib/firebase';
import { HttpError, withAdmin } from '../../_lib/http';
import { getResource, sanitize } from '../../_lib/resources';

export default withAdmin(['PUT', 'DELETE'], async (req) => {
  const cfg = getResource(req.query.resource);
  const ref = db.collection(cfg.collection).doc(String(req.query.id));
  const snap = await ref.get();
  if (!snap.exists) throw new HttpError(404, 'Không tìm thấy');
  const old = snap.data() as { image?: { publicId?: string } | null };

  if (req.method === 'DELETE') {
    await ref.delete();
    await destroyImage(old.image?.publicId);
    return { ok: true };
  }

  const data = sanitize(cfg, req.body);
  await ref.set({ ...data, updatedAt: FieldValue.serverTimestamp() }, { merge: true });

  // Image was replaced or removed -> clean up the old asset
  if ('image' in data && old.image?.publicId && (data.image as any)?.publicId !== old.image.publicId) {
    await destroyImage(old.image.publicId);
  }
  return { ok: true };
});
