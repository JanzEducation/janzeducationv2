import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { MockTest } from '../types';

// One-way SHA-256 digest (no plaintext email is stored anywhere in source code)
const AUTHORIZED_DIGEST =
  '2b5631e7824bc7485cf008c5994540eca2817f69d7eb178a20575b06dfaac59b';

async function sha256Hex(value: string): Promise<string> {
  if (typeof crypto === 'undefined' || !crypto.subtle) return '';
  const bytes = new TextEncoder().encode(value.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Verifies admin privilege from Firestore role first, falling back to one-way digest
 * so the owner retains access even before updating their users/{uid}.role field.
 */
export async function verifyAdminAccess(
  uid: string,
  email: string | null | undefined
): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists() && snap.data()?.role === 'admin') {
      return true;
    }
  } catch {
    // Fall through to digest check if offline or restricted
  }
  if (!email) return false;
  const digest = await sha256Hex(email);
  return digest === AUTHORIZED_DIGEST;
}

/**
 * Computes which tests are unlocked as Free Preview (without login).
 * Policy: Exactly ONE (the first) test inside each Exam -> Subject category
 * is available without login; all other tests require student sign-in.
 */
export function getFreePreviewTestIds(tests: MockTest[]): Set<string> {
  const groups = new Map<string, MockTest[]>();
  tests.forEach((t) => {
    const key = `${(t.exam || 'General').trim().toLowerCase()}::${(t.subject || 'General')
      .trim()
      .toLowerCase()}`;
    const list = groups.get(key) || [];
    list.push(t);
    groups.set(key, list);
  });

  const freeIds = new Set<string>();
  groups.forEach((list) => {
    // Deterministic order (oldest first, fallback title) so Test #1 stays consistent
    const sorted = [...list].sort((a, b) => {
      const ta =
        typeof a.createdAt === 'number' ? a.createdAt : a.createdAt?.seconds || 0;
      const tb =
        typeof b.createdAt === 'number' ? b.createdAt : b.createdAt?.seconds || 0;
      if (ta !== tb) return ta - tb;
      return (a.title || '').localeCompare(b.title || '');
    });
    if (sorted[0]) {
      freeIds.add(sorted[0].id);
    }
  });

  return freeIds;
}
