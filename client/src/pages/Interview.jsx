import React, { useEffect, useMemo, useRef, useState } from 'react'
import { sendInterviewMessage } from '../api/interview'

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function getTopGaps(skills = {}) {
  return Object.entries(skills)
    .map(([name, value]) => ({ name, value: Number(value) || 0 }))
    .sort((a, b) => a.value - b.value)
    .slice(0, 3)
    .map((entry) => entry.name.replace(/-/g, ' '))
}

function formatRole(roleId, roleLabel) {
  if (roleLabel) return roleLabel
  if (!roleId) return 'Software Engineering'
  return roleId.replace(/-/g, ' ')
}

export default function Interview() {
  const assessment = useMemo(() => safeParse(localStorage.getItem('sb_assessment'), {}), [])
  const skills = useMemo(() => safeParse(localStorage.getItem('sb_skills'), {}), [])
  const roleLabel = formatRole(assessment?.roleId, assessment?.roleLabel)
  const backgroundLabel = assessment?.backgroundLabel || 'Recent Graduate'
  const topGaps = useMemo(() => getTopGaps(skills), [skills])
  const fallbackGaps = useMemo(() => (assessment?.skillLabels?.length ? assessment.skillLabels.slice(0, 2).map((label) => label.replace(/-/g, ' ')) : []), [assessment])
  const displayGaps = useMemo(() => (topGaps.length ? topGaps : fallbackGaps), [topGaps, fallbackGaps])
  const displayGapText = displayGaps.join(', ') || 'communication and debugging'

  const initialQuestion = `Tell me about a time you had to debug a complex issue in production under a tight deadline. What was your process, and what did you learn?`

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeChip, setActiveChip] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    setMessages([
      {
        from: 'ai',
        text: `Hey there, I see you're preparing for a ${roleLabel} role. Based on your assessment, your biggest growth areas are ${displayGapText}. Let's sharpen that with this prompt:\n\n${initialQuestion}`,
      },
    ])
  }, [displayGapText, initialQuestion, roleLabel])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send(nextInput = input) {
    const trimmed = nextInput.trim()
    if (!trimmed || loading) return

    const userMsg = { from: 'user', text: trimmed }
    setMessages((current) => [...current, userMsg])
    setInput('')
    setActiveChip('')
    setLoading(true)

    try {
      const response = await sendInterviewMessage(trimmed, {
        roleId: assessment?.roleId,
        roleLabel,
        backgroundLabel,
        topGaps: displayGaps,
        readinessScore: assessment?.score || null,
      })
      setMessages((current) => [...current, { from: 'ai', text: response.reply || 'I need a little more detail to coach that answer.' }])
    } catch {
      setMessages((current) => [...current, { from: 'ai', text: "I hit a connection issue. Try again in a moment, and I'll keep the feedback sharp." }])
    } finally {
      setLoading(false)
    }
  }

  const chips = [
    'Give me a technical JS question',
    'Mock a behavioral interview',
    'Review my resume elevator pitch',
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-6 lg:space-y-8">
      <div className="glass p-5 sm:p-6 lg:p-7">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-950">AI INTERVIEW COACH</h2>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[24px] bg-black text-white p-4">
            <p className="text-[11px] uppercase tracking-[0.35em] text-[var(--accent)]">Role</p>
            <p className="mt-2 text-lg font-black">{roleLabel}</p>
          </div>
          <div className="rounded-[24px] bg-white border border-black/10 p-4">
            <p className="text-[11px] uppercase tracking-[0.35em] text-slate-500">Background</p>
            <p className="mt-2 text-lg font-black text-slate-950">{backgroundLabel}</p>
          </div>
          <div className="rounded-[24px] bg-[var(--accent)] text-black p-4">
            <p className="text-[11px] uppercase tracking-[0.35em] font-bold">Focus gaps</p>
            <p className="mt-2 text-lg font-black">{displayGapText}</p>
          </div>
        </div>
      </div>

      <div className="template-card p-4 sm:p-5 lg:p-6 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-black/10 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Live chat</p>
            <p className="mt-1 text-sm text-slate-600">Ask for technical, behavioral, or resume feedback.</p>
          </div>
          {loading && <div className="h-10 w-10 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />}
        </div>

        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap gap-3">
            {chips.map((chip) => (
              <button
                key={chip}
                onClick={() => {
                  setActiveChip(chip)
                  setInput(chip)
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeChip === chip ? 'bg-[var(--accent)] text-black' : 'bg-black text-white hover:opacity-90'}`}
              >
                {chip}
              </button>
            ))}
          </div>

          
        </div>

        <div className="mt-4 h-[480px] overflow-y-auto rounded-[28px] bg-[linear-gradient(180deg,rgba(17,17,17,0.02),rgba(17,17,17,0.06))] p-4 sm:p-5 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={message.from === 'ai' ? 'flex justify-start' : 'flex justify-end'}>
                <div className={`max-w-[88%] rounded-[24px] px-4 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-line ${message.from === 'ai' ? 'bg-white text-slate-800 border border-black/10' : 'bg-black text-white'}`}>
                  {message.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-[24px] bg-white border border-black/10 px-4 py-3 text-sm text-slate-500 shadow-sm">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse [animation-delay:150ms]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') send()
              }}
              className="flex-1 rounded-full border border-black/10 bg-white px-5 py-4 text-slate-950 outline-none placeholder:text-slate-400"
              placeholder="Type your interview answer here..."
            />
            <button
              onClick={() => send()}
              disabled={loading || !input.trim()}
              className="rounded-full bg-[var(--accent)] px-6 py-4 font-black text-black shadow-lg shadow-[rgba(40,242,165,0.24)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Coaching...' : 'Send'}
            </button>
          </div>
      </div>
    </div>
  )
}
