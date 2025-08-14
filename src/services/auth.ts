import { auth } from './firebase';
import { signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';

export async function ensureAuth(): Promise<User> {
  if (auth.currentUser) return auth.currentUser;
  const res = await signInAnonymously(auth);
  return res.user;
}

export function subscribeAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
