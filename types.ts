export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
}

export type ViewMode = 'chat' | 'database_view';

export type Topic = 'math' | 'coding' | 'general';

export interface DBRecord {
  id: number;
  topic: Topic;
  question_keywords: string[];
  answer: string;
}

export interface SQLResult {
  success: boolean;
  data?: any;
  error?: string;
}