import { MockTest } from '../types';
import { SECOND_GRADE_TESTS } from './secondGradeTests';
import { RAJASTHAN_EXAM_TESTS } from './rajasthanExamTests';

/**
 * Complete verified built-in exam test bank, organized Exam -> Subject -> Topic.
 * Merged seamlessly with live Firestore tests in App.tsx.
 */
export const CURATED_TESTS: MockTest[] = [
  ...SECOND_GRADE_TESTS,
  ...RAJASTHAN_EXAM_TESTS,
];

export const CURATED_TESTS_BY_ID = new Map<string, MockTest>(
  CURATED_TESTS.map((t) => [t.id, t])
);
