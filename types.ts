
export interface Subject {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Question {
  id: number;
  text: string;
}

export interface Section {
  title: string;
  instructions: string;
  marks: string;
  questions: Question[];
}

export interface QuestionPaper {
  id: string;
  subject: string;
  difficulty: Difficulty;
  maxMarks: number;
  time: string;
  sections: Section[];
  generatedAt: string;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Theme = 'light' | 'dark' | 'neon';
export type AccentColor = 'blue' | 'pink' | 'green' | 'gold';

export interface ThemeContextType {
  theme: Theme;
  accentColor: AccentColor;
  setTheme: (theme: Theme) => void;
  setAccentColor: (color: AccentColor) => void;
}
