export type ToneType = 'Amigável' | 'Profissional' | 'Direto' | 'Criativo';
export type DetailType = 'Conciso' | 'Equilibrado' | 'Detalhado';
export type MemoryCategory = 'pessoal' | 'trabalho' | 'preferencias' | 'saude' | 'outro';
export type PriorityType = 'Alta' | 'Média' | 'Baixa';

export interface MemoryItem {
  id: string;
  category: MemoryCategory;
  content: string;
  createdAt: number;
}

export interface TaskItem {
  id: string;
  title: string;
  priority: PriorityType;
  done: boolean;
  createdAt: number;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export interface Attachment {
  id: string;
  name: string;
  type: 'image' | 'text';
  mimeType?: string;
  data?: string;
  size?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  attachments?: Attachment[];
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

export interface CreatedDocument {
  filename: string;
  content: string;
  mimeType: string;
}

export interface CreatedGame {
  title: string;
  html: string;
}

export interface ImageEditRequest {
  instruction: string;
  base64: string;
  mimeType: string;
}
