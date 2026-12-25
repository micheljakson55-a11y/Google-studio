export type Locale = 'ar' | 'en';
export type Theme = 'light' | 'dark';
export type ReadingWidth = 'standard' | 'wide';

export type WorkspaceRoute = 'home' | 'chat' | 'projects' | 'history' | 'settings';
export type PublicRoute = 'landing' | 'terms' | 'privacy';

export interface FocusTask {
  id: string;
  label: string;
  time?: string;
  done: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  provider: 'google';
  initials: string;
  connectedAt: string;
  onboardingCompleted: boolean;
}

export interface AgentStep {
  id: string;
  label: string;
  detail: string;
  status: 'done' | 'active' | 'pending' | 'error';
  durationLabel?: string;
}

export interface Deliverable {
  id: string;
  title: string;
  kind: 'report' | 'code' | 'table' | 'brief';
  summary: string;
  filename: string;
  language?: string;
  updatedAt: string;
  content: string;
  rows?: { headers: string[]; data: string[][] };
}

export interface Attachment {
  id: string;
  name: string;
  sizeLabel: string;
  kind: 'document' | 'image' | 'data';
  previewUrl?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  status: 'complete' | 'streaming' | 'error';
  errorMessage?: string;
  attachments?: Attachment[];
  steps?: AgentStep[];
  deliverables?: Deliverable[];
}

export interface Conversation {
  id: string;
  title: string;
  projectId: string | null;
  pinned: boolean;
  updatedAt: string;
  messages: Message[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  instructions: string;
  updatedAt: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'neutral' | 'success' | 'error';
}
