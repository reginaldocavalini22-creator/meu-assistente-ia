import React, { useState } from 'react';
import { streamChat } from './lib/chatApi';
import type { Message } from './types';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      let reply = '';
      await streamChat({
        messages: next,
        userName: 'Você',
        tone: 'Amigável',
        detailLevel: 'Equilibrado',
        activeMemories: [],
        pendingTasks: [],
        onDelta: (t) => { reply = t; },
      });
      setMessages((m) => [...m, {
        id: crypto.randomUUID(),
        role: 'model',
        content: reply || 'Sem resposta.',
        timestamp: Date.now(),
      }]);
    } catch (e: any) {
      setMessages((m) => [...m, {
        id: crypto.randomUUID(),
        role: 'model',
        content: 'Erro: ' + (e.message || 'falha'),
        timestamp: Date.now(),
      }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 24, fontFamily: 'system-ui' }}>
      <h1>Meu Assistente Pessoal de IA</h1>
      <div style={{ border: '1px solid #334155', borderRadius: 12, padding: 16, minHeight: 300, marginBottom: 16 }}>
        {messages.length === 0 && <p style={{ color: '#94a3b8' }}>Envie uma mensagem para começar.</p>}
        {messages.map((m) => (
          <div key={m.id} style={{ margin: '12px 0', textAlign: m.role === 'user' ? 'right' : 'left' }}>
            <strong>{m.role === 'user' ? 'Você' : 'Assistente'}:</strong> {m.content}
          </div>
        ))}
        {loading && <p>Pensando...</p>}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Digite sua mensagem..."
          style={{ flex: 1, padding: 12, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
        />
        <button onClick={send} disabled={loading} style={{ padding: '12px 20px', borderRadius: 8, background: '#6366f1', color: '#fff', border: 'none' }}>
          Enviar
        </button>
      </div>
    </div>
  );
}
