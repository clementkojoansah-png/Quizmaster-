export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export type QuizStatus = 'idle' | 'loading' | 'active' | 'finished';

export interface QuizState {
  category: QuizCategory | null;
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  userAnswers: Record<string, string>;
  status: QuizStatus;
}
