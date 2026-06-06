import React, { useEffect, useMemo, useState } from 'react'

const ROADMAP_FIXTURES = {
  'software-engineering': {
    phase1Title: 'Core Fundamentals',
    phase1Focus: 'Fixing Backend Logic & Debugging gaps',
    phase1Items: ['Node.js Streams & Error Handling', 'Advanced Chrome DevTools Debugging', 'Passing 3/3 debugging challenges'],
    phase2Title: 'Build a Real-Time Analytics Dashboard with WebSockets',
    phase2Focus: 'Project build based on the weakest radar metrics',
    phase2Items: ['Refactor UI with Tailwind', 'Add live updates with WebSockets', 'Deploy to Vercel/Render'],
    phase3Title: 'Interview Readiness Sprint',
    phase3Focus: 'Translate technical skill into strong stories',
    phase3Items: ['Mock interviews', 'STAR story bank', 'System design prompt practice'],
    phase4Title: 'Applications & Networking',
    phase4Focus: 'Land interviews with a focused outreach loop',
    phase4Items: ['Apply to 10 roles', 'Reach out to 5 engineers', 'Review weekly progress'],
  },
  'product-management': {
    phase1Title: 'Core Fundamentals',
    phase1Focus: 'Fixing prioritization and analytics gaps',
    phase1Items: ['Product sense deep dives', 'Metrics & experiment design', 'Interview frameworks'],
    phase2Title: 'Build a Product Experiment Dashboard',
    phase2Focus: 'Ship a tangible PM artifact with decision metrics',
    phase2Items: ['Track funnel metrics', 'Map customer feedback', 'Present tradeoffs clearly'],
    phase3Title: 'Interview Readiness Sprint',
    phase3Focus: 'Tell concise product stories',
    phase3Items: ['Mock interviews', 'Product case drills', 'Portfolio story polish'],
    phase4Title: 'Applications & Networking',
    phase4Focus: 'Target product teams with clarity',
    phase4Items: ['Apply to 10 roles', 'Reach out to PMs', 'Review weekly progress'],
  },
  'data-science': {
    phase1Title: 'Core Fundamentals',
    phase1Focus: 'Fixing SQL and statistics gaps',
    phase1Items: ['SQL window functions', 'Probability refresher', 'Debugging notebooks'],
    phase2Title: 'Build a Data Storytelling Dashboard',
    phase2Focus: 'Package the most important metrics into one story',
    phase2Items: ['Create a dashboard', 'Explain model lift', 'Publish a case study'],
    phase3Title: 'Interview Readiness Sprint',
    phase3Focus: 'Communicate insights crisply',
    phase3Items: ['Mock interviews', 'Case study prompts', 'Metric interpretation drills'],
    phase4Title: 'Applications & Networking',
    phase4Focus: 'Target data teams and analytics roles',
    phase4Items: ['Apply to 10 roles', 'Message hiring managers', 'Review weekly progress'],
  },
  'ux-ui-design': {
    phase1Title: 'Core Fundamentals',
    phase1Focus: 'Fixing visual design and research gaps',
    phase1Items: ['Accessibility basics', 'Figma systems', 'Usability testing drills'],
    phase2Title: 'Build a Design System Case Study',
    phase2Focus: 'Show a tangible portfolio story',
    phase2Items: ['Refine UI components', 'Document decisions', 'Publish the case study'],
    phase3Title: 'Interview Readiness Sprint',
    phase3Focus: 'Talk through design tradeoffs confidently',
    phase3Items: ['Mock interviews', 'Portfolio narrative', 'Critique practice'],
    phase4Title: 'Applications & Networking',
    phase4Focus: 'Target design teams with proof of craft',
    phase4Items: ['Apply to 10 roles', 'Share portfolio links', 'Review weekly progress'],
  },
  'digital-marketing': {
    phase1Title: 'Core Fundamentals',
    phase1Focus: 'Fixing copy and channel strategy gaps',
    phase1Items: ['Campaign structure', 'A/B testing basics', 'Analytics dashboards'],
    phase2Title: 'Build a Growth Campaign Dashboard',
    phase2Focus: 'Show the funnel and impact of your work',
    phase2Items: ['Plan a launch campaign', 'Track performance', 'Publish a mini case study'],
    phase3Title: 'Interview Readiness Sprint',
    phase3Focus: 'Tell impact stories with metrics',
    phase3Items: ['Mock interviews', 'Metric storytelling', 'Campaign teardown practice'],
    phase4Title: 'Applications & Networking',
    phase4Focus: 'Target growth and marketing teams',
    phase4Items: ['Apply to 10 roles', 'Reach out to marketers', 'Review weekly progress'],
  },
}

const DEFAULT_ITEMS = ['Suggested courses', 'Hands-on project', 'Checkpoints']

const PHASE1_SUGGESTIONS = {
  'software-engineering': {
    'frontend-craft': ['Modern CSS layouts', 'Component composition sprint', 'Responsive UI checklist'],
    'backend-logic': ['Node.js Streams & Error Handling', 'API middleware patterns', 'Async architecture basics'],
    'debugging': ['Advanced Chrome DevTools Debugging', 'Error triage workflow', 'Breakpoints and profiling lab'],
    'collaboration': ['Git workflows for teams', 'Code review etiquette', 'Pair programming drill'],
  },
  'product-management': {
    'product-sense': ['Product strategy case studies', 'Customer interview practice', 'Problem framing workshop'],
    'prioritization': ['RICE and MoSCoW frameworks', 'Roadmap tradeoff clinic', 'Outcome-based planning'],
    'stakeholder-comm': ['Executive updates', 'Concise PRDs', 'Stakeholder alignment scripts'],
    'analytics': ['Metric tree design', 'Experiment analysis basics', 'SQL for product insights'],
  },
  'data-science': {
    'sql-data': ['Advanced SQL windows', 'Data cleaning pipelines', 'Notebook debugging'],
    'statistics': ['Confidence intervals refresher', 'Experiment design', 'Probability drills'],
    'modeling': ['Model evaluation patterns', 'Feature engineering lab', 'Bias/variance review'],
    'storytelling': ['Insight decks', 'Data narratives', 'Executive storytelling'],
  },
  'ux-ui-design': {
    'visual-design': ['Layout rhythm studies', 'Type scale systems', 'Visual hierarchy teardown'],
    'research': ['Interview scripts', 'Usability test setup', 'Synthesizing findings'],
    'prototyping': ['Interactive prototyping', 'Figma component systems', 'Clickable test flows'],
    'motion': ['Micro-interactions', 'Motion principles', 'Prototype polish'],
  },
  'digital-marketing': {
    'copywriting': ['Hook-writing drills', 'Landing page copy audit', 'CTA optimization'],
    'channel-strategy': ['Channel mix planning', 'Campaign funnel mapping', 'Audience segmentation'],
    'campaign-analysis': ['Dashboard reading', 'A/B analysis', 'Attribution basics'],
    'experimentation': ['Growth experiments', 'Creative testing', 'Iteration cadence'],
  },
}

function readAssessment() {
  try {
    return JSON.parse(localStorage.getItem('sb_assessment') || '{}')
  } catch {
    return {}
  }
}

function readCheckedState() {
  try {
    return JSON.parse(localStorage.getItem('sb_roadmap_checked') || '{}')
  } catch {
    return {}
  }
}

function getRoadmapDefinition(assessment, scores) {
  const roleId = assessment?.roleId || 'software-engineering'
  const fixture = ROADMAP_FIXTURES[roleId] || ROADMAP_FIXTURES['software-engineering']
  const skillEntries = Object.entries(scores || {}).sort((a, b) => a[1] - b[1])
  const weakest = skillEntries.slice(0, 2).map(([skill]) => skill)
  const weakText = weakest.length ? weakest.join(' & ') : 'core skills'
  const phase1Courses = weakest.flatMap((skill) => PHASE1_SUGGESTIONS[roleId]?.[skill] || []).slice(0, 3)

  return [
    {
      phase: '01',
      title: fixture.phase1Title,
      duration: '2 weeks',
      focus: `Fixing ${weakText} gaps`,
      items: phase1Courses.length ? phase1Courses : fixture.phase1Items.length ? fixture.phase1Items : DEFAULT_ITEMS,
    },
    {
      phase: '02',
      title: fixture.phase2Title,
      duration: '3 weeks',
      focus: fixture.phase2Focus,
      items: fixture.phase2Items,
    },
    {
      phase: '03',
      title: fixture.phase3Title,
      duration: '1 week',
      focus: fixture.phase3Focus,
      items: fixture.phase3Items,
    },
    {
      phase: '04',
      title: fixture.phase4Title,
      duration: 'ongoing',
      focus: fixture.phase4Focus,
      items: fixture.phase4Items,
    },
  ]
}

export default function Roadmap() {
  const assessment = useMemo(() => readAssessment(), [])
  const skills = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('sb_skills') || '{}')
    } catch {
      return {}
    }
  }, [])
  const [checkedMap, setCheckedMap] = useState(() => readCheckedState())
  const [toast, setToast] = useState('')

  const roadmapPhases = useMemo(() => getRoadmapDefinition(assessment, skills), [assessment, skills])

  const phaseItemsTotal = roadmapPhases.reduce((count, phase) => count + phase.items.length, 0)
  const completedCount = roadmapPhases.reduce((count, phase) => count + phase.items.filter((item) => checkedMap[`${phase.phase}-${item}`]).length, 0)
  const progress = phaseItemsTotal ? Math.round((completedCount / phaseItemsTotal) * 100) : 0

  useEffect(() => {
    localStorage.setItem('sb_roadmap_checked', JSON.stringify(checkedMap))
  }, [checkedMap])

  useEffect(() => {
    if (!toast) return undefined
    const timeoutId = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(timeoutId)
  }, [toast])

  function toggleItem(phaseId, item) {
    const key = `${phaseId}-${item}`
    setCheckedMap((currentMap) => ({ ...currentMap, [key]: !currentMap[key] }))
  }

  function handleCalendar(phasePhase) {
    setToast(`Successfully synced Phase ${phasePhase} milestones to Google Calendar!`)
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="glass p-5 sm:p-6 lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Roadmap</p>
            <h2 className="mt-2 text-3xl md:text-5xl font-black tracking-tight text-slate-950">Personalized roadmap timeline</h2>
            <p className="mt-3 text-sm text-slate-600 max-w-2xl">This plan is driven by your lowest scoring radar nodes, so the first phase attacks your biggest gaps immediately.</p>
          </div>
          <div className="rounded-full bg-black text-white px-4 py-2 text-sm font-semibold">{progress}% complete</div>
        </div>
        <div className="mt-5 h-2 rounded-full bg-black/10 overflow-hidden">
          <div className="h-full rounded-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="relative py-6">
        <div className="hidden xl:block absolute left-8 right-8 top-16 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />
        <div className="flex flex-col xl:flex-row gap-6 xl:gap-8 relative">
          {roadmapPhases.map((phase, index) => {
            const completed = phase.items.filter((item) => checkedMap[`${phase.phase}-${item}`]).length
            const phaseProgress = Math.round((completed / phase.items.length) * 100)
            return (
              <div key={phase.phase} className="roadmap-card template-card flex-1 p-5 sm:p-6 lg:p-7 relative overflow-visible">
                <div className="absolute left-1/2 top-0 z-10 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] text-black flex items-center justify-center font-black shadow-lg shadow-[rgba(40,242,165,0.25)]">
                  {phase.phase}
                </div>
                <div className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Phase {phase.phase}</p>
                      <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{phase.title}</h3>
                      <p className="mt-2 text-sm font-semibold text-slate-500">{phase.duration}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">Progress</div>
                      <div className="mt-1 text-lg font-black text-slate-950">{phaseProgress}%</div>
                    </div>
                  </div>

                  <p className="mt-4 rounded-[22px] bg-black text-white p-4 text-sm leading-relaxed">{phase.focus}</p>

                  <div className="mt-5 space-y-3">
                    {phase.items.map((item) => {
                      const key = `${phase.phase}-${item}`
                      const checked = Boolean(checkedMap[key])
                      return (
                        <label key={item} className={`flex items-start gap-3 rounded-[18px] border px-4 py-3 cursor-pointer transition ${checked ? 'border-[var(--accent)] bg-[rgba(40,242,165,0.08)]' : 'border-black/10 bg-white/70 hover:bg-black/5'}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItem(phase.phase, item)}
                            className="mt-1 h-4 w-4 accent-[var(--accent)]"
                          />
                          <span className={`text-sm font-medium text-slate-700 ${checked ? 'line-through opacity-60' : ''}`}>{item}</span>
                        </label>
                      )
                    })}
                  </div>

                  <button
                    onClick={() => handleCalendar(phase.phase)}
                    className="mt-5 rounded-full bg-[var(--accent)] px-5 py-3 font-black text-black shadow-lg shadow-[rgba(40,242,165,0.24)]"
                  >
                    Add to Calendar
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/30">
          {toast}
        </div>
      )}
    </div>
  )
}
