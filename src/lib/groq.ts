const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'llama-3.3-70b-versatile'
const LS_KEY = 'insightiq_groq_key'

export interface VoiceNoteSummary {
  gist: string
  bullets: string[]
  mood: string[]
  next_action: string
}

/** Resolve Groq API key: env var → localStorage fallback */
export function getGroqKey(): string {
  return (
    (import.meta.env.VITE_GROQ_API_KEY as string | undefined) ||
    localStorage.getItem(LS_KEY) ||
    ''
  )
}

/** Persist a manually-entered key to localStorage */
export function saveGroqKey(key: string): void {
  localStorage.setItem(LS_KEY, key)
}

/**
 * Send a voice-note transcript to Groq Llama and parse the structured summary.
 * @param transcript - Raw speech-to-text transcript
 * @returns Parsed VoiceNoteSummary object
 */
export async function summariseTranscript(
  transcript: string,
): Promise<VoiceNoteSummary> {
  const key = getGroqKey()
  if (!key) throw new Error('No Groq API key found. Please enter one above.')

  const prompt = `Analyse this voice note transcript and return a JSON object with exactly these keys:
- "gist": one concise sentence summarising the whole note
- "bullets": array of 3-5 key point strings
- "mood": array of 1-3 mood/tone tag strings (e.g. "reflective", "energised", "anxious")
- "next_action": one concrete next step the speaker should take

Transcript:
"""
${transcript}
"""

Reply with ONLY valid JSON, no markdown fences.`

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 512,
      response_format: { type: 'json_object' },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { error?: { message?: string } }
    throw new Error(err.error?.message ?? `HTTP ${res.status}`)
  }

  const data = await res.json() as {
    choices: { message: { content: string } }[]
  }
  const raw = data.choices[0].message.content.trim()
  return JSON.parse(raw) as VoiceNoteSummary
}
