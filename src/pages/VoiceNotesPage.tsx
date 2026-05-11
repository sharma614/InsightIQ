import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { summariseTranscript, saveGroqKey, getGroqKey } from '@/lib/groq'
import type { VoiceNoteSummary } from '@/lib/groq'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Mic, Square, Sparkles, Copy, Clock, Trash2,
  Crown, Check, Key, ChevronRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

// ── Types ─────────────────────────────────────────────────────────────────────
interface HistoryEntry extends VoiceNoteSummary {
  transcript: string
  date: string
}

const HIST_KEY = 'insightiq_voice_history'

// ── Helpers ───────────────────────────────────────────────────────────────────
function getHistory(): HistoryEntry[] {
  try { return JSON.parse(localStorage.getItem(HIST_KEY) ?? '[]') as HistoryEntry[] }
  catch { return [] }
}

function pushHistory(entry: HistoryEntry) {
  const hist = [entry, ...getHistory()].slice(0, 5)
  localStorage.setItem(HIST_KEY, JSON.stringify(hist))
}

// ── Animated waveform bars ─────────────────────────────────────────────────────
function Waveform({ active }: { active: boolean }) {
  const bars = [20, 32, 24, 38, 28, 35, 22, 30, 18, 26, 34, 20]
  return (
    <div className={cn('flex items-center justify-center gap-0.5 h-10 transition-opacity duration-300', active ? 'opacity-100' : 'opacity-0')}>
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-full bg-violet-400"
          style={{
            animation: active ? `waveBar 1.2s ease-in-out ${(i * 0.08).toFixed(2)}s infinite` : 'none',
            height: active ? `${h}px` : '4px',
            transition: 'height 0.3s',
          }}
        />
      ))}
      <style>{`
        @keyframes waveBar {
          0%, 100% { transform: scaleY(0.2); }
          50%       { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function VoiceNotesPage() {
  const { isPro } = useAuth()

  // API key
  const [keyInput, setKeyInput] = useState('')
  const [keySaved, setKeySaved] = useState(false)

  // Recording
  const recognitionRef = useRef<unknown>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [status, setStatus] = useState('Tap the mic to start recording')
  const finalTextRef = useRef('')

  // Summary
  const [summary, setSummary] = useState<VoiceNoteSummary | null>(null)
  const [summarising, setSummarising] = useState(false)
  const [summaryError, setSummaryError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  // History
  const [history, setHistory] = useState<HistoryEntry[]>([])

  // ── Init ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    const saved = getGroqKey()
    if (saved) setKeyInput(saved)
    setHistory(getHistory())
  }, [])

  // ── Key save ───────────────────────────────────────────────────────────────
  const handleSaveKey = () => {
    if (!keyInput.trim()) return
    saveGroqKey(keyInput.trim())
    setKeySaved(true)
    setTimeout(() => setKeySaved(false), 2000)
  }

  // ── Recording ──────────────────────────────────────────────────────────────
  const startRecording = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) {
      setStatus('Speech API not supported. Use Chrome or Edge.')
      return
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec: any = new SR()
    rec.continuous = true
    rec.interimResults = true
    rec.lang = 'en-US'
    finalTextRef.current = transcript

    rec.onresult = (e: any) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalTextRef.current += e.results[i][0].transcript + ' '
        else interim += e.results[i][0].transcript
      }
      setTranscript(finalTextRef.current + interim)
    }

    rec.onerror = (e: any) => {
      setStatus(`Error: ${e.error}`)
      stopRecording()
    }

    rec.onend = () => { if (recognitionRef.current) rec.start() }

    rec.start()
    recognitionRef.current = rec
    setIsRecording(true)
    setStatus('Listening…')
  }, [transcript])

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rec = recognitionRef.current as any
      rec.onend = null
      rec.stop()
      recognitionRef.current = null
    }
    setTranscript(finalTextRef.current.trim())
    setIsRecording(false)
    setStatus('Tap the mic to start recording')
  }, [])

  const toggleRecording = () => isRecording ? stopRecording() : startRecording()

  // ── Summarise ─────────────────────────────────────────────────────────────
  const handleSummarise = async () => {
    if (!transcript.trim()) return
    setSummarising(true)
    setSummaryError(null)
    setSummary(null)
    try {
      const result = await summariseTranscript(transcript.trim())
      setSummary(result)
      const entry: HistoryEntry = { ...result, transcript: transcript.trim(), date: new Date().toISOString() }
      pushHistory(entry)
      setHistory(getHistory())
    } catch (e) {
      setSummaryError((e as Error).message)
    } finally {
      setSummarising(false)
    }
  }

  // ── Copy ──────────────────────────────────────────────────────────────────
  const handleCopy = () => {
    if (!summary) return
    const text = [
      summary.gist,
      '',
      'Key Points:',
      ...summary.bullets.map(b => `• ${b}`),
      '',
      `Mood: ${summary.mood.join(', ')}`,
      '',
      `Next Action: ${summary.next_action}`,
    ].join('\n')
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // ── Clear ─────────────────────────────────────────────────────────────────
  const handleClear = () => {
    if (isRecording) stopRecording()
    finalTextRef.current = ''
    setTranscript('')
    setSummary(null)
    setSummaryError(null)
  }

  // ── Load from history ──────────────────────────────────────────────────────
  const loadNote = (entry: HistoryEntry) => {
    setTranscript(entry.transcript)
    finalTextRef.current = entry.transcript
    setSummary(entry)
    setSummaryError(null)
  }

  // ── Pro gate ──────────────────────────────────────────────────────────────
  if (!isPro) {
    return (
      <div className="p-6 min-h-full bg-slate-950 flex items-center justify-center">
        <Card className="border-slate-800 bg-slate-900 max-w-md w-full">
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <div className="w-14 h-14 rounded-full bg-violet-600/20 flex items-center justify-center">
              <Crown className="h-7 w-7 text-amber-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-lg">Voice Notes — Pro Feature</p>
              <p className="text-slate-400 text-sm mt-1 max-w-xs">
                Record, transcribe, and summarise voice notes with AI. Available exclusively on the Pro plan.
              </p>
            </div>
            <div className="flex gap-2 flex-wrap justify-center">
              <span className="text-xs bg-violet-500/20 text-violet-300 border border-violet-500/30 px-3 py-1 rounded-full">🎤 Voice Recording</span>
              <span className="text-xs bg-violet-500/20 text-violet-300 border border-violet-500/30 px-3 py-1 rounded-full">🤖 AI Summarisation</span>
              <span className="text-xs bg-violet-500/20 text-violet-300 border border-violet-500/30 px-3 py-1 rounded-full">💾 Note History</span>
            </div>
            <Button asChild className="bg-violet-600 hover:bg-violet-700 text-white gap-2">
              <Link to="/billing">
                <Crown className="h-4 w-4" />
                Upgrade to Pro — $9/month
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Full UI (Pro users) ────────────────────────────────────────────────────
  return (
    <div className="p-6 space-y-6 min-h-full bg-slate-950">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Mic className="h-6 w-6 text-violet-400" />
          Voice Notes
        </h1>
        <p className="text-slate-400 text-sm mt-1">Record your thoughts — let AI distil them into clarity.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* ── Left column: recorder + summary ── */}
        <div className="xl:col-span-2 space-y-6">

          {/* API Key card */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Key className="h-4 w-4 text-violet-400" />
                <CardTitle className="text-white text-sm">Groq API Key</CardTitle>
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-0.5 ml-auto"
                >
                  Get free key <ChevronRight className="h-3 w-3" />
                </a>
              </div>
              <CardDescription className="text-slate-500 text-xs">
                Powered by Llama 3.3 70B via Groq — free tier, ~14,400 req/day
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  id="groq-key-input"
                  type="password"
                  value={keyInput}
                  onChange={e => setKeyInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSaveKey()}
                  placeholder="gsk_…"
                  className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-500 font-mono text-sm"
                />
                <Button
                  id="save-groq-key"
                  onClick={handleSaveKey}
                  className="bg-violet-600 hover:bg-violet-700 text-white gap-1.5 shrink-0"
                >
                  {keySaved ? <><Check className="h-4 w-4" /> Saved</> : 'Save'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recorder card */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader>
              <CardTitle className="text-white text-base">Recorder</CardTitle>
              <CardDescription className="text-slate-400">
                Chrome & Edge only for voice recording. You can also type directly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Waveform + mic button */}
              <div className="flex flex-col items-center gap-4 py-2">
                <Waveform active={isRecording} />

                <button
                  id="record-btn"
                  onClick={toggleRecording}
                  title={isRecording ? 'Stop recording' : 'Start recording'}
                  className={cn(
                    'w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 border-2',
                    isRecording
                      ? 'border-red-500 bg-red-500/10 shadow-[0_0_0_0_rgba(239,68,68,0.4)] animate-[recordPulse_1.5s_ease-in-out_infinite]'
                      : 'border-violet-500 bg-violet-600/10 hover:bg-violet-600/20 hover:border-violet-400',
                  )}
                >
                  {isRecording
                    ? <Square className="h-7 w-7 fill-red-500 text-red-500" />
                    : <Mic className="h-7 w-7 text-violet-400" />
                  }
                </button>

                <p className="text-slate-500 text-xs italic">{status}</p>
              </div>

              <style>{`
                @keyframes recordPulse {
                  0%   { box-shadow: 0 0 0 0   rgba(239,68,68,0.4); }
                  70%  { box-shadow: 0 0 0 18px rgba(239,68,68,0);   }
                  100% { box-shadow: 0 0 0 0   rgba(239,68,68,0);   }
                }
              `}</style>

              {/* Transcript */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-widest">Transcript</label>
                <textarea
                  id="transcript-box"
                  value={transcript}
                  onChange={e => { setTranscript(e.target.value); finalTextRef.current = e.target.value }}
                  rows={5}
                  placeholder="Your spoken words will appear here — or type directly…"
                  className="w-full rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-500 text-sm p-3 leading-relaxed resize-y outline-none focus:border-violet-500 transition-colors"
                />
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 flex-wrap">
                <Button
                  id="summarise-btn"
                  onClick={handleSummarise}
                  disabled={summarising || !transcript.trim()}
                  className="bg-violet-600 hover:bg-violet-700 text-white gap-2"
                >
                  {summarising
                    ? <><span className="h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />Summarising…</>
                    : <><Sparkles className="h-4 w-4" />Summarise</>
                  }
                </Button>
                <Button
                  id="clear-btn"
                  variant="ghost"
                  onClick={handleClear}
                  className="text-slate-400 hover:text-white hover:bg-slate-800 gap-2"
                >
                  <Trash2 className="h-4 w-4" /> Clear
                </Button>
              </div>

              {summaryError && (
                <p className="text-red-400 text-sm">{summaryError}</p>
              )}
            </CardContent>
          </Card>

          {/* Summary card */}
          {(summarising || summary) && (
            <Card className="border-slate-800 bg-slate-900">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet-400" />
                  <CardTitle className="text-white text-base">AI Summary</CardTitle>
                </div>
                {summary && (
                  <Button
                    id="copy-summary-btn"
                    size="sm"
                    variant="ghost"
                    onClick={handleCopy}
                    className="text-slate-400 hover:text-white hover:bg-slate-800 gap-1.5"
                  >
                    {copied ? <><Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {summarising ? (
                  <div className="space-y-3">
                    <Skeleton className="h-5 w-full bg-slate-700" />
                    <Skeleton className="h-4 w-5/6 bg-slate-700" />
                    <Skeleton className="h-4 w-4/5 bg-slate-700" />
                    <Skeleton className="h-4 w-3/4 bg-slate-700" />
                  </div>
                ) : summary ? (
                  <>
                    {/* Gist */}
                    <p className="text-white font-medium italic leading-relaxed">{summary.gist}</p>

                    {/* Key points */}
                    <div>
                      <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">Key Points</p>
                      <ul className="space-y-1.5">
                        {summary.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2 text-sm text-slate-300 leading-relaxed">
                            <span className="text-violet-400 mt-0.5">▸</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mood tags */}
                    <div>
                      <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">Mood / Tone</p>
                      <div className="flex gap-2 flex-wrap">
                        {summary.mood.map(m => (
                          <span
                            key={m}
                            className="bg-violet-600/20 border border-violet-500/30 text-violet-300 text-xs px-3 py-1 rounded-full"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Next action */}
                    <div>
                      <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">Next Action</p>
                      <div className="bg-slate-800 border-l-2 border-violet-500 rounded-r-lg px-4 py-3 text-sm text-slate-300 leading-relaxed">
                        {summary.next_action}
                      </div>
                    </div>
                  </>
                ) : null}
              </CardContent>
            </Card>
          )}
        </div>

        {/* ── Right column: history ── */}
        <div className="space-y-4">
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-violet-400" />
                <CardTitle className="text-white text-base">Recent Notes</CardTitle>
              </div>
              <CardDescription className="text-slate-400 text-xs">Last 5 notes — click to reload</CardDescription>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <p className="text-slate-500 text-sm text-center py-6">No notes yet. Record your first one!</p>
              ) : (
                <div className="space-y-2">
                  {history.map((h, i) => (
                    <button
                      key={i}
                      onClick={() => loadNote(h)}
                      className="w-full text-left rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-violet-500/50 p-3 transition-all duration-150 group"
                    >
                      <p className="text-xs text-slate-500 mb-1">
                        {new Date(h.date).toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-300 italic line-clamp-2 group-hover:text-white transition-colors">
                        {h.gist || h.transcript.slice(0, 80)}
                      </p>
                      {h.mood?.length > 0 && (
                        <p className="text-xs text-violet-400 mt-1">{h.mood.join(' · ')}</p>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tips card */}
          <Card className="border-slate-800 bg-slate-900/50">
            <CardContent className="pt-4 space-y-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Tips</p>
              <ul className="space-y-1.5 text-xs text-slate-500">
                <li>🎤 Chrome & Edge required for voice recording</li>
                <li>📝 You can type or paste text instead</li>
                <li>🔑 Get a free Groq key at console.groq.com</li>
                <li>💾 Last 5 notes auto-saved locally</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
