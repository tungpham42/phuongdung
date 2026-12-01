import { FieldValue } from 'firebase-admin/firestore';
import { db } from '../../_lib/firebase';
import { withAdmin } from '../../_lib/http';
import { getResource, sanitize } from '../../_lib/resources';

export default withAdmin(['GET', 'POST'], async (req) => {
  const cfg = getResource(req.query.resource);
  const col = db.collection(cfg.collection);

  if (req.method === 'GET') {
    const snap = await col.get();
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0));
  }

  const data = sanitize(cfg, req.body);
  const ref = await col.add({
    order: 0,
    ...data,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return { id: ref.id };
});
