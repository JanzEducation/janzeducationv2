import { MockTest } from '../types';

/**
 * Selects strictly ONE free preview test per Exam + Subject category.
 * All remaining tests in each category require student sign-in.
 */
export function getFreePreviewTestIds(tests: MockTest[]): Set<string> {
  const grouped = new Map<string, MockTest[]>();

  tests.forEach((t) => {
    const examKey = (t.exam || 'General').trim().toLowerCase();
    const subjectKey = (t.subject || 'General').trim().toLowerCase();
    const key = `${examKey}::${subjectKey}`;
    const list = grouped.get(key) || [];
    list.push(t);
    grouped.set(key, list);
  });

  const freeIds = new Set<string>();
  grouped.forEach((list) => {
    const sorted = [...list].sort((a, b) => {
      const ta = typeof a.createdAt === 'number' ? a.createdAt : a.createdAt?.seconds || 0;
      const tb = typeof b.createdAt === 'number' ? b.createdAt : b.createdAt?.seconds || 0;
      if (ta !== tb) return ta - tb;
      return a.title.localeCompare(b.title);
    });
    if (sorted[0]) {
      freeIds.add(sorted[0].id);
    }
  });

  return freeIds;
}

/**
 * Validates post-login redirect paths to prevent open-redirect vulnerabilities.
 */
export function getSafeNextPath(raw: string | null): string {
  if (!raw) return '/dashboard.html';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '/dashboard.html';
  }
  return trimmed;
}
