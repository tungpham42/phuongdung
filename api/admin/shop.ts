import { FieldValue } from 'firebase-admin/firestore';
import { db } from '../_lib/firebase';
import { withAdmin } from '../_lib/http';
import { sanitize, shopConfig } from '../_lib/resources';

const ref = db.collection(shopConfig.collection).doc('shop');

export default withAdmin(['GET', 'PUT'], async (req) => {
  if (req.method === 'GET') return (await ref.get()).data() ?? {};
  const data = sanitize(shopConfig, req.body);
  await ref.set({ ...data, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true };
});
