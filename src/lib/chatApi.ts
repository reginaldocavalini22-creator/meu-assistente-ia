import type { Message, MemoryItem, TaskItem, ToneType, DetailType } from '../types';

function apiUrl(route: string): string {
  return route;
}

export async function streamChat(params: {
  messages: Message[];
  userName: string;
  tone: ToneType;
  detailLevel: DetailType;
  activeMemories: MemoryItem[];
  pendingTasks: TaskItem[];
  onDelta: (text: string) => void;
}): Promise<{ text: string }> {
  const res = await fetch(apiUrl('/api/chat'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: params.messages,
      userName: params.userName,
      tone: params.tone,
      detailLevel: params.detailLevel,
      activeMemories: params.activeMemories,
      pendingTasks: params.pendingTasks,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Falha no chat');
  }
  const data = await res.json();
  params.onDelta(data.text || '');
  return { text: data.text || '' };
}
