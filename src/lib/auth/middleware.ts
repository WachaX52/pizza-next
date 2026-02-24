import { cookies } from 'next/headers';
import { verifyToken } from './jwt';
import { findUserById, removePassword, UserWithoutPassword } from '../db/auth';

export async function getCurrentUser(): Promise<UserWithoutPassword | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;

  if (!token) {
    return null;
  }

  const payload = verifyToken(token);

  if (!payload) {
    return null;
  }

  const user = findUserById(payload.userId);

  if (!user) {
    return null;
  }

  return removePassword(user);
}

export function requireAuth(user: UserWithoutPassword | null) {
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}
