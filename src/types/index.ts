export interface Question {
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
}

export interface MockTest {
  id: string;
  exam: string;
  subject: string;
  topic?: string;
  level?: string;
  source?: 'firestore' | 'curated';
  title: string;
  duration?: number;
  negativeMarking?: number;
  totalQuestions?: number;
  questions: Question[];
  createdAt?: { seconds: number; nanoseconds: number } | number | null;
}

export interface TestResult {
  id?: string;
  testId: string;
  userId: string;
  userName?: string;
  score: number;
  accuracy: number;
  correctCount?: number;
  wrongCount?: number;
  skippedCount?: number;
  negativeMarks?: number;
  timeTakenSec?: number;
  answers: Record<number, number>;
  timestamp?: { seconds: number; nanoseconds: number } | number | null;
}

export interface LocalAttempt {
  score: number;
  accuracy: number;
  correctCount?: number;
  wrongCount?: number;
  skippedCount?: number;
  answers: Record<number, number>;
  timestamp: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photo?: string | null;
  role?: 'student' | 'admin';
  isAdmin?: boolean;
}

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: string;
  links?: { label: string; href: string }[];
}

export interface BlogPost {
  slug: string;
  urlPath: string;
  title: string;
  description: string;
  keywords: string;
  date: string;
  displayDate: string;
  category: string;
  tags: string[];
  author: string;
  readTime: string;
  coverImage: string;
  relatedExam?: string;
  sections: BlogSection[];
}

export type Language = 'hi' | 'en';
