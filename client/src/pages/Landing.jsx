import React from 'react'
export default function Landing({onStart}){
  return (
    <section className="mx-auto w-full max-w-none space-y-10 lg:space-y-12 px-2 sm:px-3 lg:px-4 xl:px-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(380px,1fr)] items-stretch">
        <div className="template-card overflow-hidden p-5 lg:p-6 min-h-[520px] flex flex-col justify-between relative">
          <div className="absolute inset-x-0 top-0 h-2 bg-[var(--accent)]"></div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl text-left">
              <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">SkillBridge AI</p>
              <h2 className="mt-2 text-5xl md:text-7xl font-black tracking-tight leading-none text-slate-950">We bring clarity to careers.</h2>
            </div>
            <div className="rounded-full bg-black text-white px-5 py-2 text-sm font-semibold shadow-lg">04 JUN 2026</div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] mt-8">
            <div className="rounded-[28px] bg-black text-white p-6 lg:p-8 min-h-[320px] flex flex-col justify-between overflow-hidden relative">
              <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_70%_18%,rgba(40,242,165,0.22),transparent_20%),radial-gradient(circle_at_82%_72%,rgba(40,242,165,0.14),transparent_16%)]"></div>
              <div className="relative z-10">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)] mb-3">Personalized guidance</p>
                <div className="text-4xl md:text-6xl font-black leading-none">Bridge skills to opportunity.</div>
                <p className="mt-4 max-w-xl text-white/72 text-sm md:text-base">Personalized career roadmaps, AI interview coaching, and portfolio insights for students and graduates.</p>
              </div>
              <div className="relative z-10 flex flex-wrap gap-3">
                <button className="template-button rounded-full px-6 py-3 font-black" onClick={onStart}>Start your project</button>
                <button className="rounded-full px-6 py-3 font-semibold border border-white/15 bg-white/5 text-white">See how it works</button>
              </div>
            </div>

            <div className="rounded-[28px] bg-[var(--accent)] p-6 lg:p-8 flex flex-col justify-between text-black min-h-[320px]">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] font-bold">Site of the day</p>
                <div className="mt-4 text-4xl md:text-6xl font-black leading-[0.9] tracking-tight">Your roadmap, styled like a studio landing page.</div>
                <p className="mt-4 max-w-sm text-sm md:text-base font-medium text-black/80">A high-contrast interface with the same bold cards, rounded buttons, and green accent language from the templates.</p>
              </div>
              <div className="flex items-center justify-between gap-4 mt-6">
                <div className="flex -space-x-3">
                  <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center font-bold border-2 border-[var(--accent)]">A</div>
                  <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center font-bold border-2 border-[var(--accent)]">B</div>
                  <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center font-bold border-2 border-[var(--accent)]">C</div>
                </div>
                <button className="rounded-full bg-black text-white px-5 py-3 font-semibold">Visit website</button>
              </div>
            </div>
          </div>
        </div>

        <div className="template-card p-6 lg:p-7 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Why SkillBridge AI</p>
            <h3 className="mt-2 text-2xl font-black tracking-tight">Built for sharp, high-contrast learning journeys.</h3>
          </div>

          <div className="space-y-5">
            <div className="rounded-[24px] bg-black text-white p-5">
              <div className="text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">Assessment</div>
              <p className="mt-2 text-sm text-white/75">Quick self-assessment to measure readiness and discover gaps.</p>
            </div>
            <div className="rounded-[24px] bg-white p-5 border border-black/10">
              <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">AI Interview Coach</div>
              <p className="mt-2 text-sm text-slate-700">Practice answers and get concise feedback to improve responses.</p>
            </div>
            <div className="rounded-[24px] bg-[var(--accent)] p-5 text-black">
              <div className="text-[11px] uppercase tracking-[0.3em] font-bold">Roadmap Generator</div>
              <p className="mt-2 text-sm text-black/75">Personalized learning paths tailored to target roles.</p>
            </div>
          </div>

          <button className="rounded-full bg-black text-white px-6 py-4 font-semibold text-left self-start">Explore features</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="template-card p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Assessment</p>
          <h4 className="mt-3 text-2xl font-black">Identify the gaps.</h4>
          <p className="text-sm text-slate-600 mt-3">Quick self-assessment to measure readiness and discover gaps.</p>
        </div>
        <div className="template-card p-6 bg-black text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Interview Coach</p>
          <h4 className="mt-3 text-2xl font-black">Practice with feedback.</h4>
          <p className="text-sm text-white/70 mt-3">Practice answers and get concise feedback to improve responses.</p>
        </div>
        <div className="template-card p-6 bg-[var(--accent)] text-black">
          <p className="text-xs uppercase tracking-[0.3em] font-bold">Roadmap Generator</p>
          <h4 className="mt-3 text-2xl font-black">Follow a tailored path.</h4>
          <p className="text-sm text-black/75 mt-3">Personalized learning paths tailored to target roles.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] items-start">
        <div className="template-card p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">What students say</p>
          <div className="mt-4 space-y-4">
            <div className="rounded-[22px] bg-black text-white p-4">
              <div className="font-semibold">"Helped me land my first internship"</div>
              <div className="text-xs text-white/65 mt-1">Alex, Computer Science</div>
            </div>
            <div className="rounded-[22px] bg-white border border-black/10 p-4">
              <div className="font-semibold">"Roadmap was spot-on and actionable"</div>
              <div className="text-xs text-slate-500 mt-1">Priya, Data Science</div>
            </div>
          </div>
        </div>
        <div className="template-card p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Pricing preview</p>
          <h3 className="mt-2 text-2xl font-black">Simple plans, same visual rhythm.</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] bg-white p-5 border border-black/10">
              <div className="font-black text-lg">Free</div>
              <div className="text-sm text-slate-600 mt-2">Basic assessments, limited AI coaching</div>
            </div>
            <div className="rounded-[24px] bg-black text-white p-5">
              <div className="font-black text-lg">Pro preview</div>
              <div className="text-sm text-white/70 mt-2">Full roadmap, portfolio analysis, priority support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
