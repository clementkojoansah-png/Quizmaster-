import { QuizCategory } from './types';

export const CATEGORIES: QuizCategory[] = [
  {
    id: 'general',
    name: 'General Knowledge',
    description: 'A mix of everything from history to pop culture.',
    icon: 'Globe',
    color: 'indigo'
  },
  {
    id: 'science',
    name: 'Science & Nature',
    description: 'Explore the wonders of biology, physics, and the universe.',
    icon: 'Atom',
    color: 'emerald'
  },
  {
    id: 'computing',
    name: 'Computer Science',
    description: 'Tech, algorithms, and the digital frontier.',
    icon: 'Cpu',
    color: 'blue'
  },
  {
    id: 'history',
    name: 'World History',
    description: 'Journey through the eras that shaped our world.',
    icon: 'Scroll',
    color: 'amber'
  }
];

export const INITIAL_QUESTIONS: Record<string, any[]> = {
  general: [
    {
      id: 'g1',
      text: 'Which planet is known as the Red Planet?',
      options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
      correctAnswer: 'Mars',
      explanation: 'Mars is often called the Red Planet because of the iron oxide (rust) on its surface.'
    },
    {
      id: 'g2',
      text: 'What is the largest ocean on Earth?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
      correctAnswer: 'Pacific Ocean',
      explanation: 'The Pacific Ocean is the largest and deepest of Earth\'s oceanic divisions.'
    }
  ]
};
