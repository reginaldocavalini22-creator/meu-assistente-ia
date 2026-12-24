import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.json({
    ok: true,
    apiConfigured: Boolean(process.env.GEMINI_API_KEY),
    model: 'gemini-helium',
  });
}
