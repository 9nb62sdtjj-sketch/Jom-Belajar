export type UserRole = 'PARENT' | 'CHILD';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  pin?: string; // For parent PIN authentication
}

export interface ChildProfile {
  id: string;
  name: string;
  avatarUrl: string;
  starBalance: number;
  parentId: string;
}

export interface CurriculumSP {
  id: string;
  code: string;
  name: string;
  description?: string;
}

export interface CurriculumSK {
  id: string;
  code: string;
  name: string;
  spList: CurriculumSP[];
}

export interface CurriculumTopic {
  id: string;
  code: string;
  name: string;
  skList: CurriculumSK[];
}

export interface CurriculumDomain {
  id: string;
  name: string;
  topics: CurriculumTopic[];
}

export interface ExerciseTemplate {
  id: string;
  name: string;
  description: string;
  category: 'NUMBER' | 'OPERATIONS' | 'FRACTIONS' | 'MONEY' | 'TIME' | 'MEASUREMENT' | 'SHAPES' | 'DATA';
  defaultQuestionType: QuestionType;
  tags: string[];
}

export type QuestionType =
  | 'multiple_choice'
  | 'number_input'
  | 'fill_in_blank'
  | 'ordering'
  | 'matching'
  | 'picture_selection'
  | 'true_false';

export type StimulusType =
  | 'text'
  | 'objects_count'
  | 'number_line'
  | 'clock'
  | 'coins'
  | 'shapes'
  | 'pictograph'
  | 'pattern'
  | 'blocks';

export interface ValidationResult {
  valid: boolean;
  issues: string[];
  mathematicalCorrect: boolean;
  curriculumAligned: boolean;
  singleCorrectAnswer: boolean;
  languageCorrect: boolean;
  difficultyAppropriate: boolean;
}

export interface Question {
  id: string;
  subject: string;
  year: number;
  topic: string;
  sk: string;
  sp: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionType: QuestionType;
  stimulusType?: StimulusType;
  stimulusData?: Record<string, any>;
  stimulus?: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  marks: number;
  validationStatus?: ValidationResult;
}

export type ExerciseStatus =
  | 'draft'
  | 'generating'
  | 'validated'
  | 'needs_review'
  | 'approved'
  | 'assigned'
  | 'in_progress'
  | 'completed'
  | 'archived';

export interface Exercise {
  id: string;
  title: string;
  subject: string;
  year: number;
  topic: string;
  sk: string;
  sp: string;
  templateId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionCount: number;
  questions: Question[];
  status: ExerciseStatus;
  assignedToChildId?: string;
  assignedByParentId?: string;
  dueDate?: string;
  createdAt: string;
  approvedAt?: string;
  assignedAt?: string;
}

export interface QuestionAnswer {
  questionId: string;
  childAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
  sk: string;
  sp: string;
  topic: string;
}

export interface ExerciseSubmission {
  id: string;
  exerciseId: string;
  exerciseTitle: string;
  childId: string;
  answers: QuestionAnswer[];
  score: number;
  totalQuestions: number;
  starsAwarded: number;
  completedAt: string;
}

export interface StarTransaction {
  id: string;
  childId: string;
  amount: number; // Positive = earned, Negative = deducted
  type: 'exercise_completed' | 'parent_deduction' | 'bonus' | 'adjustment';
  exerciseTitle?: string;
  parentNote?: string; // Private parent description (e.g. "Toy", "Treat")
  createdAt: string;
  balanceAfter: number;
}

export interface MasteryRecord {
  childId: string;
  domain: string;
  topicCode: string;
  topicName: string;
  skCode: string;
  spCode: string;
  totalAttempted: number;
  totalCorrect: number;
  percentage: number;
  status: 'STRONG' | 'DEVELOPING' | 'NEEDS_ATTENTION';
  lastUpdated: string;
}

export interface WeakAreaInsight {
  id: string;
  domain: string;
  topicName: string;
  skCode: string;
  spCode: string;
  message: string;
  recommendedTemplateId: string;
  recommendedDifficulty: 'easy' | 'medium' | 'hard';
  recommendedQuestionCount: number;
  accuracy: number;
}
