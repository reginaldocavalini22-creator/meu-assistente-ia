import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

const MODEL_NAME = 'gemini-helium';
const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!apiKey) {
    return res.status(503).json({ error: 'AI_GATEWAY_API_KEY não configurada no Vercel.' });
  }
  try {
    const body = req.body || {};
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (messages.length === 0) return res.status(400).json({ error: 'Envie uma mensagem.' });

    const input = messages.slice(-10).map((m: any) => ({
      type: m.role === 'user' ? 'user_input' : 'model_output',
      content: [{ type: 'text', text: String(m.content || '') }],
    }));

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input,
      system_instruction: 'Você é um assistente útil que responde em português.',
      store: false,
    });

    return res.json({ text: interaction.output_text || 'Sem resposta.', model: MODEL_NAME });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Erro no Gemini' });
  }
}
