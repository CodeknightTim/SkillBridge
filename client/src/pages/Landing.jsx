import React from 'react'
export default function Landing({onStart}){
  return (
    <section className="grid gap-8 lg:grid-cols-2 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-4">Bridge skills to opportunity</h2>
        <p className="text-lg text-slate-400 mb-6">Personalized career roadmaps, AI interview coaching, and portfolio insights for students and graduates.</p>
        <div className="flex gap-3">
          <button className="px-5 py-3 bg-white text-slate-900 rounded-lg" onClick={onStart}>Get started — it's free</button>
          <button className="px-5 py-3 border border-white/20 rounded-lg text-white/90">Explore features</button>
        </div>
      </div>
      <div className="glass p-6">
        <h3 className="font-semibold mb-2">Why SkillBridge AI</h3>
        <ul className="text-slate-400 space-y-2">
          <li>Automated skill-gap analysis</li>
          <li>AI-generated, actionable learning roadmaps</li>
          <li>Mock interviews with feedback</li>
        </ul>
      </div>
    </section>
  )
}
