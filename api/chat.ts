import type { VercelRequest, VercelResponse } from '@vercel/node';

const MODEL_NAME = 'google/gemini-2.5-flash';
const GATEWAY_URL = 'https://ai-gateway.vercel.sh/v1/chat/completions';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const apiKey = process.env.AI_GATEWAY_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'AI_GATEWAY_API_KEY não configurada no Vercel.' });
  }
  try {
    const body = req.body || {};
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (messages.length === 0) return res.status(400).json({ error: 'Envie uma mensagem.' });

    const gatewayResponse = await fetch(GATEWAY_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          { role: 'system', content: 'Você é um assistente útil que responde em português.' },
          ...messages.slice(-10).map((m: any) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: String(m.content || ''),
          })),
        ],
      }),
    });

    if (!gatewayResponse.ok) {
      throw new Error(`AI Gateway (${gatewayResponse.status}): ${await gatewayResponse.text()}`);
    }

    const result = await gatewayResponse.json();
    const text = result.choices?.[0]?.message?.content;

    return res.json({ text: text || 'Sem resposta.', model: MODEL_NAME });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Erro na AI Gateway' });
  }
}
