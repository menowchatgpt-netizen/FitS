import { getFitsEnv } from '../utils/env';

interface GeminiPart {
  text: string;
}

interface GeminiContent {
  role: 'user' | 'model';
  parts: GeminiPart[];
}

interface GeminiRequest {
  contents: GeminiContent[];
  systemInstruction?: { parts: GeminiPart[] };
  generationConfig?: {
    temperature?: number;
    topP?: number;
    maxOutputTokens?: number;
    responseMimeType?: string;
  };
}

interface GeminiResponse {
  candidates?: Array<{
    content: { parts: Array<{ text: string }> };
    finishReason: string;
  }>;
  error?: { message: string; code: number };
}

const ENDPOINT = (model: string, key: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

/**
 * Thin Gemini REST client. Free-tier friendly (gemini-1.5-flash).
 * No SDK dependency → works identically on RN and the browser.
 */
export class GeminiClient {
  constructor(private readonly model: string = 'gemini-1.5-flash') {}

  async generate(opts: {
    system: string;
    history: Array<{ role: 'user' | 'assistant'; content: string }>;
    user: string;
    json?: boolean;
    temperature?: number;
  }): Promise<string> {
    const env = getFitsEnv();
    const body: GeminiRequest = {
      systemInstruction: { parts: [{ text: opts.system }] },
      contents: [
        ...opts.history.map<GeminiContent>((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        { role: 'user', parts: [{ text: opts.user }] },
      ],
      generationConfig: {
        temperature: opts.temperature ?? 0.6,
        topP: 0.95,
        maxOutputTokens: 1024,
        ...(opts.json ? { responseMimeType: 'application/json' } : {}),
      },
    };

    const res = await fetch(ENDPOINT(this.model, env.GEMINI_API_KEY), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

    const json = (await res.json()) as GeminiResponse;
    if (!res.ok || json.error) {
      throw new Error(`Gemini error: ${json.error?.message ?? res.statusText}`);
    }

    const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Gemini returned no text');
    return text;
  }
}
