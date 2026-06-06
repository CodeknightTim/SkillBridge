import React, { useState, useEffect } from 'react'
import Landing from './pages/Landing'
import Assessment from './pages/Assessment'
import Results from './pages/Results'
import Roadmap from './pages/Roadmap'
import Interview from './pages/Interview'

export default function App(){
  const [view,setView] = useState('landing')
  const [dark,setDark] = useState(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(()=>{ document.documentElement.classList.toggle('dark', dark) },[dark])
  return (
    <div className="min-h-screen text-slate-950">
      <header className="px-4 pt-4 pb-3 sticky top-0 z-30">
        <div className="mx-auto max-w-7xl rounded-full bg-black text-white shadow-2xl shadow-black/15 px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-[var(--accent)] text-black flex items-center justify-center font-black">SB</div>
            <h1 className="text-xl font-semibold tracking-tight">SkillBridge AI</h1>
          </div>
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/5 p-1">
            <button onClick={()=>setView('landing')} className={`px-4 py-2 rounded-full font-semibold transition ${view==='landing' ? 'bg-[var(--accent)] text-black' : 'text-white/85 hover:text-white'}`}>Home</button>
            <button onClick={()=>setView('assessment')} className={`px-4 py-2 rounded-full font-semibold transition ${view==='assessment' ? 'bg-[var(--accent)] text-black' : 'text-white/85 hover:text-white'}`}>Assessment</button>
            <button onClick={()=>setView('results')} className={`px-4 py-2 rounded-full font-semibold transition ${view==='results' ? 'bg-[var(--accent)] text-black' : 'text-white/85 hover:text-white'}`}>Results</button>
            <button onClick={()=>setView('roadmap')} className={`px-4 py-2 rounded-full font-semibold transition ${view==='roadmap' ? 'bg-[var(--accent)] text-black' : 'text-white/85 hover:text-white'}`}>Roadmap</button>
            <button onClick={()=>setView('interview')} className={`px-4 py-2 rounded-full font-semibold transition ${view==='interview' ? 'bg-[var(--accent)] text-black' : 'text-white/85 hover:text-white'}`}>Interview Coach</button>
          </nav>
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:flex items-center bg-white text-slate-700 rounded-full overflow-hidden pl-5 pr-1 py-1 min-w-[300px]">
              <input aria-label="Search" className="bg-transparent outline-none text-sm flex-1 placeholder:text-slate-400" placeholder="Search..." />
              <button className="w-12 h-12 rounded-full bg-[var(--accent)] text-black font-black">⌕</button>
            </div>
            <button onClick={()=>setDark(d=>!d)} className="px-5 py-3 rounded-full bg-white text-black font-semibold hover:opacity-90 transition">{dark ? 'Light' : 'Dark'}</button>
          </div>
        </div>
      </header>

      <main className="px-2 sm:px-3 lg:px-4 pb-10 pt-4 max-w-none mx-auto">
        {view==='landing' && <Landing onStart={()=>setView('assessment')}/>} 
        {view==='assessment' && <Assessment onComplete={()=>setView('results')}/>}
        {view==='results' && <Results/>}
        {view==='roadmap' && <Roadmap/>}
        {view==='interview' && <Interview/>}
      </main>
    </div>
  )
}
