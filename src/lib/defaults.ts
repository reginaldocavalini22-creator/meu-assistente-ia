import type { MemoryItem, TaskItem, NoteItem } from '../types';

export const defaultMemories: MemoryItem[] = [
  { id: '1', category: 'pessoal', content: 'Prefere respostas em português.', createdAt: Date.now() },
];

export const defaultTasks: TaskItem[] = [];

export const defaultNotes: NoteItem[] = [
  { id: 'n1', title: 'Boas-vindas', content: 'Aqui você pode guardar notas rápidas.', updatedAt: Date.now() },
];
