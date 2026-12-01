import { getAuth } from 'firebase/auth';
import { app } from '../firebase';

// Only imported by admin code, so the public bundle never loads Firebase Auth.
export const auth = getAuth(app);
