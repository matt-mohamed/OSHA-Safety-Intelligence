import { auth } from '../firebase/firebase';

const API_URL = import.meta.env.VITE_API_URL || '';

export async function authFetch(path, init = {}) {
  const headers = new Headers(init.headers);
  const user = auth.currentUser;

  if (user) {
    headers.set('Authorization', `Bearer ${await user.getIdToken()}`);
  }

  return fetch(`${API_URL}${path}`, { ...init, headers });
}