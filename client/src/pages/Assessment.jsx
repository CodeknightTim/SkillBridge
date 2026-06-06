import React, { useEffect, useMemo, useState } from 'react'

const ROLE_OPTIONS = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    tagline: 'Build products, platforms, and scalable systems.',
    skills: [
      { key: 'frontend-craft', label: 'Frontend Craft', left: 'Just started', right: 'Ship it in my sleep' },
      { key: 'backend-logic', label: 'Backend Logic', left: 'Just started', right: 'Ship it in my sleep' },
      { key: 'debugging', label: 'Debugging', left: 'Just started', right: 'Ship it in my sleep' },
      { key: 'collaboration', label: 'Team Collaboration', left: 'Just started', right: 'Ship it in my sleep' },
    ],
  },
  {
    id: 'product-management',
    title: 'Product Management',
    tagline: 'Turn customer insight into shipped decisions.',
    skills: [
      { key: 'product-sense', label: 'Product Sense', left: 'Learning the ropes', right: 'Reads the room instantly' },
      { key: 'prioritization', label: 'Prioritization', left: 'Just getting started', right: 'Always has the plan' },
      { key: 'stakeholder-comm', label: 'Stakeholder Communication', left: 'Just getting started', right: 'Always has the plan' },
      { key: 'analytics', label: 'Analytics', left: 'Just getting started', right: 'Always has the plan' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    tagline: 'Translate data into decisions and experiments.',
    skills: [
      { key: 'sql-data', label: 'SQL + Data Wrangling', left: 'Still learning', right: 'Feels like muscle memory' },
      { key: 'statistics', label: 'Statistics', left: 'Still learning', right: 'Feels like muscle memory' },
      { key: 'modeling', label: 'Modeling', left: 'Still learning', right: 'Feels like muscle memory' },
      { key: 'storytelling', label: 'Storytelling', left: 'Still learning', right: 'Feels like muscle memory' },
    ],
  },
  {
    id: 'ux-ui-design',
    title: 'UX / UI Design',
    tagline: 'Shape interfaces that feel clear, tactile, and polished.',
    skills: [
      { key: 'visual-design', label: 'Visual Design', left: 'Exploring basics', right: 'Make it feel premium' },
      { key: 'research', label: 'Research', left: 'Exploring basics', right: 'Make it feel premium' },
      { key: 'prototyping', label: 'Prototyping', left: 'Exploring basics', right: 'Make it feel premium' },
      { key: 'motion', label: 'Motion Sense', left: 'Exploring basics', right: 'Make it feel premium' },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    tagline: 'Grow brands with creative and performance loops.',
    skills: [
      { key: 'copywriting', label: 'Copywriting', left: 'Testing the waters', right: 'Converts in my sleep' },
      { key: 'channel-strategy', label: 'Channel Strategy', left: 'Testing the waters', right: 'Converts in my sleep' },
      { key: 'campaign-analysis', label: 'Campaign Analysis', left: 'Testing the waters', right: 'Converts in my sleep' },
      { key: 'experimentation', label: 'Experimentation', left: 'Testing the waters', right: 'Converts in my sleep' },
    ],
  },
]

const BACKGROUND_OPTIONS = [
  { id: 'student', title: 'Fresh Student', description: 'Looking for internships and first breaks.' },
  { id: 'graduate', title: 'Recent Graduate', description: 'Looking for entry-level roles.' },
  { id: 'switcher', title: 'Career Switcher', description: 'Bringing alternative experience.' },
]

const FALLBACK_SKILLS = [
  { key: 'communication', label: 'Communication', left: 'Just started', right: 'Can mentor others' },
  { key: 'problem-solving', label: 'Problem Solving', left: 'Just started', right: 'Can mentor others' },
  { key: 'tooling', label: 'Tools + Workflow', left: 'Just started', right: 'Can mentor others' },
  { key: 'confidence', label: 'Confidence', left: 'Just started', right: 'Can mentor others' },
]

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function getDefaultSkills(role) {
  const skillSet = role?.skills?.length ? role.skills : FALLBACK_SKILLS
  return Object.fromEntries(skillSet.map((skill) => [skill.key, 58]))
}

function getRoleById(roleId) {
  return ROLE_OPTIONS.find((role) => role.id === roleId) || ROLE_OPTIONS[0]
}

export default function Assessment({ onComplete }) {
  const savedAssessment = useMemo(() => safeParse(localStorage.getItem('sb_assessment'), null), [])
  const [step, setStep] = useState(0)
  const [roleId, setRoleId] = useState(localStorage.getItem('sb_role') || savedAssessment?.roleId || '')
  const [skills, setSkills] = useState(() => safeParse(localStorage.getItem('sb_skills'), savedAssessment?.skills || {}))
  const [background, setBackground] = useState(localStorage.getItem('sb_background') || savedAssessment?.background || '')
  const [asset, setAsset] = useState(localStorage.getItem('sb_asset') || savedAssessment?.asset || '')
  const [loading, setLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)

  const activeRole = getRoleById(roleId)
  const activeSkills = activeRole.skills.length ? activeRole.skills : FALLBACK_SKILLS
  const totalSteps = 4

  useEffect(() => {
    if (step !== 1) return

    setSkills((currentSkills) => {
      const nextSkills = { ...currentSkills }
      activeSkills.forEach((skill) => {
        if (nextSkills[skill.key] === undefined) nextSkills[skill.key] = 58
      })
      localStorage.setItem('sb_skills', JSON.stringify(nextSkills))
      return nextSkills
    })
  }, [activeSkills, step])

  useEffect(() => {
    if (!loading) return undefined

    const startTime = performance.now()
    let frameId = 0

    const tick = (time) => {
      const elapsed = time - startTime
      const progress = Math.min(100, (elapsed / 3000) * 100)
      setLoadingProgress(progress)
      if (progress < 100) frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    const timeoutId = window.setTimeout(() => onComplete(), 3000)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.clearTimeout(timeoutId)
    }
  }, [loading, onComplete])

  function persistState(nextState) {
    localStorage.setItem('sb_assessment', JSON.stringify(nextState))
    localStorage.setItem('sb_role', nextState.roleId)
    localStorage.setItem('sb_skills', JSON.stringify(nextState.skills))
    localStorage.setItem('sb_background', nextState.background)
    localStorage.setItem('sb_asset', nextState.asset)
  }

  function selectRole(id) {
    const nextRole = getRoleById(id)
    const nextSkills = getDefaultSkills(nextRole)
    setRoleId(id)
    setSkills(nextSkills)
    persistState({ roleId: id, roleLabel: nextRole.title, skillLabels: nextRole.skills.map((skill) => skill.label), skills: nextSkills, background, backgroundLabel: background ? BACKGROUND_OPTIONS.find((option) => option.id === background)?.title || '' : '', asset })
    setStep(1)
  }

  function updateSkill(skillKey, value) {
    setSkills((currentSkills) => {
      const nextSkills = { ...currentSkills, [skillKey]: value }
      const currentRole = getRoleById(roleId)
      persistState({ roleId, roleLabel: currentRole.title, skillLabels: currentRole.skills.map((skill) => skill.label), skills: nextSkills, background, backgroundLabel: background ? BACKGROUND_OPTIONS.find((option) => option.id === background)?.title || '' : '', asset })
      return nextSkills
    })
  }

  function selectBackground(id) {
    setBackground(id)
    const currentRole = getRoleById(roleId)
    const nextBackground = BACKGROUND_OPTIONS.find((option) => option.id === id)
    persistState({ roleId, roleLabel: currentRole.title, skillLabels: currentRole.skills.map((skill) => skill.label), skills, background: id, backgroundLabel: nextBackground?.title || '', asset })
    setStep(3)
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setAsset(file.name)
    const currentRole = getRoleById(roleId)
    persistState({ roleId, roleLabel: currentRole.title, skillLabels: currentRole.skills.map((skill) => skill.label), skills, background, backgroundLabel: background ? BACKGROUND_OPTIONS.find((option) => option.id === background)?.title || '' : '', asset: file.name })
  }

  function submitAssessment() {
    const currentRole = getRoleById(roleId)
    persistState({ roleId, roleLabel: currentRole.title, skillLabels: currentRole.skills.map((skill) => skill.label), skills, background, backgroundLabel: background ? BACKGROUND_OPTIONS.find((option) => option.id === background)?.title || '' : '', asset })
    setLoadingProgress(0)
    setLoading(true)
  }

  const progress = loading ? 100 : ((step + 1) / totalSteps) * 100

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl template-card p-6 sm:p-8 lg:p-10 overflow-hidden relative">
        <div className="absolute inset-x-0 top-0 h-2 bg-[var(--accent)]" />
        <div className="absolute -left-28 top-10 h-56 w-56 rounded-full bg-[rgba(40,242,165,0.18)] blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-44 w-44 rounded-full bg-black/15 blur-3xl" />
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">AI Analysis</p>
        <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight text-slate-950">Running your profile through SkillBridge AI.</h2>
        <p className="mt-4 max-w-2xl text-slate-600 text-base md:text-lg">We&apos;re combining your role choice, confidence sliders, background, and portfolio signal into a tailored roadmap.</p>
        <div className="mt-8 rounded-[28px] bg-black text-white p-5 md:p-6 border border-white/10 shadow-2xl shadow-[rgba(40,242,165,0.12)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">AI Analysis running...</div>
              <div className="mt-2 text-lg font-semibold">Preparing your personalized results</div>
            </div>
            <div className="h-12 w-12 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
          </div>
          <div className="mt-6 h-3 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-150" style={{ width: `${loadingProgress}%` }} />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
            <span>Profile parsing</span>
            <span>{Math.round(loadingProgress)}%</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 lg:space-y-8">
      <div className="glass p-4 sm:p-5 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Assessment</p>
            <h2 className="mt-2 text-3xl md:text-5xl font-black tracking-tight text-slate-950">A few clicks to your roadmap.</h2>
          </div>
          <div className="rounded-full bg-black text-white px-4 py-2 text-sm font-semibold">Step {step + 1} of {totalSteps}</div>
        </div>
        <div className="mt-5 h-2 rounded-full bg-black/10 overflow-hidden">
          <div className="h-full rounded-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {step === 0 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Step 1</p>
              <h3 className="mt-2 text-2xl md:text-4xl font-black tracking-tight text-slate-950">What&apos;s your target destination?</h3>
            </div>
            <p className="text-sm text-slate-500 max-w-xl">Pick a track, then we&apos;ll tailor the confidence sliders and results to that destination.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {ROLE_OPTIONS.map((role) => {
              const selected = roleId === role.id
              return (
                <button
                  key={role.id}
                  onClick={() => selectRole(role.id)}
                  className={`template-card text-left p-5 sm:p-6 min-h-[170px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${selected ? 'ring-4 ring-[var(--accent)] ring-offset-2 ring-offset-transparent border-[var(--accent)]' : ''}`}
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-slate-500">Track</p>
                    <h4 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{role.title}</h4>
                    <p className="mt-3 text-sm text-slate-600 max-w-xs">{role.tagline}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Click to choose</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${selected ? 'bg-[var(--accent)] text-black' : 'bg-black text-white'}`}>{selected ? 'Selected' : 'Open'}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Step 2</p>
              <h3 className="mt-2 text-2xl md:text-4xl font-black tracking-tight text-slate-950">Rate your confidence in these core areas.</h3>
            </div>
            <button onClick={() => setStep(2)} className="rounded-full bg-black text-white px-5 py-3 font-semibold">Continue</button>
          </div>

          <div className="space-y-4">
            {activeSkills.map((skill) => (
              <div key={skill.key} className="template-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-lg font-black text-slate-950">{skill.label}</div>
                    <div className="text-sm text-slate-500">How ready do you feel right now?</div>
                  </div>
                  <div className="rounded-full bg-black text-white px-3 py-1 text-xs font-semibold">{Math.round(skills[skill.key] ?? 58)}%</div>
                </div>
                <div className="mt-4 rounded-full bg-black/5 p-3 sm:p-4">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={skills[skill.key] ?? 58}
                    onChange={(event) => updateSkill(skill.key, Number(event.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                  <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-slate-500">
                    <span>{skill.left}</span>
                    <span>{skill.right}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Step 3</p>
              <h3 className="mt-2 text-2xl md:text-4xl font-black tracking-tight text-slate-950">Where are you currently at?</h3>
            </div>
            <p className="text-sm text-slate-500 max-w-xl">This helps the roadmap know whether to prioritize internships, entry-level roles, or a transition plan.</p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {BACKGROUND_OPTIONS.map((option) => {
              const selected = background === option.id
              return (
                <button
                  key={option.id}
                  onClick={() => selectBackground(option.id)}
                  className={`template-card text-left p-6 sm:p-7 min-h-[240px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${selected ? 'ring-4 ring-[var(--accent)] ring-offset-2 ring-offset-transparent border-[var(--accent)]' : ''}`}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Background</p>
                    <h4 className="mt-3 text-2xl font-black tracking-tight text-slate-950">{option.title}</h4>
                    <p className="mt-3 text-sm text-slate-600 max-w-xs">{option.description}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Select this path</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${selected ? 'bg-[var(--accent)] text-black' : 'bg-black text-white'}`}>{selected ? 'Selected' : 'Choose'}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Step 4</p>
              <h3 className="mt-2 text-2xl md:text-4xl font-black tracking-tight text-slate-950">Drop your LinkedIn PDF, resume, or portfolio link.</h3>
            </div>
            <button onClick={submitAssessment} className="rounded-full bg-black text-white px-5 py-3 font-semibold">Submit</button>
          </div>

          <div className="template-card p-4 sm:p-6 lg:p-8 bg-white/80 backdrop-blur-xl border-dashed border-2 border-black/10">
            <label className="block cursor-pointer">
              <input type="file" className="hidden" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={handleFileChange} />
              <div className="rounded-[28px] border border-dashed border-black/15 bg-[rgba(40,242,165,0.08)] p-6 sm:p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-[var(--accent)] text-2xl font-black shadow-lg shadow-[rgba(40,242,165,0.15)]">+</div>
                <h4 className="mt-4 text-2xl font-black tracking-tight text-slate-950">Click to upload or drop a file</h4>
                <p className="mt-2 text-sm text-slate-600">Resume, LinkedIn PDF, or a portfolio screenshot works great for the demo.</p>
                <div className="mt-4 inline-flex items-center rounded-full bg-black text-white px-4 py-2 text-sm font-semibold">
                  {asset ? `Uploaded: ${asset}` : 'Choose a file'}
                </div>
              </div>
            </label>

            <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr] items-start">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Or paste a portfolio or LinkedIn link</label>
                <input
                  value={asset}
                  onChange={(event) => {
                    const nextAsset = event.target.value
                    setAsset(nextAsset)
                    persistState({ roleId, skills, background, asset: nextAsset })
                  }}
                  className="w-full rounded-full border border-black/10 bg-white px-5 py-4 text-slate-950 outline-none placeholder:text-slate-400"
                  placeholder="https://linkedin.com/in/your-name"
                />
              </div>
              <div className="rounded-[24px] bg-black text-white p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">Demo note</p>
                <p className="mt-2 text-sm text-white/75">After submit, we&apos;ll show a sleek 3-second AI Analysis state before the results page.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="flex justify-between gap-3">
        <button
          disabled={step === 0 || loading}
          onClick={() => setStep((currentStep) => Math.max(0, currentStep - 1))}
          className="rounded-full border border-black/10 bg-white px-5 py-3 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Back
        </button>

        {step < 3 ? (
          <button
            onClick={() => setStep((currentStep) => Math.min(3, currentStep + 1))}
            disabled={step === 0 && !roleId}
            className="rounded-full bg-[var(--accent)] px-6 py-3 font-black text-black shadow-lg shadow-[rgba(40,242,165,0.24)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        ) : (
          <button onClick={submitAssessment} className="rounded-full bg-[var(--accent)] px-6 py-3 font-black text-black shadow-lg shadow-[rgba(40,242,165,0.24)]">
            Submit
          </button>
        )}
      </div>
    </div>
  )
}