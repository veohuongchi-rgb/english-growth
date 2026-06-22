/**
 * Types representing English Teacher Growth 2026-2027 application structures
 */

export interface MonthlyRoadmap {
  id: string; // e.g., "06-2026"
  name: string; // e.g., "Tháng 6/2026"
  coreContent: string;
  kpiTarget: string;
  evidenceNeeded: string;
  progress: number; // 0 to 100
  completed: boolean;
}

export interface VocabItem {
  id: string;
  word: string;
  ipa: string;
  vietnamese: string;
  example: string;
  exampleVi: string;
}

export interface VocabTopic {
  id: string;
  name: string;
  icon: string; // lucide icon name
  items: VocabItem[];
}

export interface CommandItem {
  id: string;
  english: string;
  vietnamese: string;
  category: "greetings" | "instruction" | "management" | "activities" | "feedback";
}

export interface MathModule {
  id: string;
  title: string;
  icon: string;
  vocab: VocabItem[];
  sentencePatterns: { en: string; vi: string }[];
  game: {
    name: string;
    description: string;
    instructions: string;
  };
  practice: string;
}

export interface Message {
  role: "user" | "model";
  text: string;
  timestamp: string;
  grammarError?: string; // Grammar feedback if available
  suggestion?: string; // Better alternative if available
}

export interface TestQuestion {
  id: string;
  type: "vocab" | "listening" | "reading" | "writing" | "speaking";
  questionText: string;
  options?: string[]; // Multiple choice
  correctAnswer?: string;
  passage?: string; // For reading comprehension
  listeningScript?: string; // What is spoken in Listening
  speakingPrompt?: string; // Prompt for the user to read or speak
}

export interface EvidenceItem {
  id: string;
  monthId: string; // links to roadmap month
  type: "video" | "audio" | "image" | "lesson_plan" | "worksheet";
  name: string;
  fileSize?: string;
  dateSubmitted: string;
  notes?: string;
  fileData?: string; // base64 representation if uploaded locally
}

export interface UserStats {
  currentLevel: string; // e.g., "A1"
  targetLevel: string; // e.g., "A2"
  yearProgress: number; // calculated completion
  streak: number;
  totalHours: number;
  totalVocabLearned: number;
  completedTests: Record<string, number>; // Test ID -> Score (max 100)
}

export interface SpeechEvaluationResult {
  transcript: string;
  score: number;
  strengths: string;
  weaknesses: string;
  tips: string;
  modelPronunciationGuide: string;
}

export interface SpeechHistoryItem {
  id: string;
  phrase: string;
  score: number;
  transcript: string;
  timestamp: string;
  strengths: string;
  weaknesses: string;
  tips: string;
  modelPronunciationGuide?: string;
}

