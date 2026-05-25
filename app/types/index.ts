export interface WordNode {
  word: string;
  type: "synonym" | "antonym" | "collocation" | "formal" | "informal" | "idiom";
  example: string;
}

export interface WordWeb {
  word: string;
  meaning: string;
  arabic: string;
  nodes: WordNode[];
  commonPhrases: string[];
  level: "A1" | "A2" | "B1" | "B2" | "C1";
}

export interface Alternative {
  expression: string;
  tone: "formal" | "casual" | "polite" | "direct" | "friendly" | "professional";
  whenToUse: string;
  example: string;
}

export interface SituationCard {
  id: number;
  category: string;
  emoji: string;
  situation: string;
  context: string;
  baseExpression: string;
  baseArabic: string;
  alternatives: Alternative[];
  movieExample: {
    movie: string;
    scene: string;
    dialogue: string[];
    note: string;
  };
  practice: {
    prompt: string;
    hints: string[];
    sampleAnswer: string;
  };
  relatedWords: string[];
}

export interface GameQuestion {
  id: number;
  type: "scramble" | "context" | "shadow";
  question: string;
  correctAnswer: string;
  options?: string[];
  words?: string[];
  context?: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface LevelProgress {
  completed: number;
  total: number;
}

export interface UserProgress {
  completedSituations: number[];
  knownWords: string[];
  practiceWords: string[];
  gameScores: Record<string, number>;
  streak: number;
  lastStudyDate: string | null;
  totalWordsLearned: number;
  voiceAttempts: number;
  confidenceLevel: number;
  aiCorrectionsCount: number;
  writingSamplesCount: number;
  estimatedLevel: string;
  weakSkills: string[];
  lastRecommendedPractice: string;
  writingImprovementScore: number;
  levelProgressByCEFR: Record<string, LevelProgress>;
}
