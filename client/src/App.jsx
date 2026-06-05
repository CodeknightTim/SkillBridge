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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <header className="p-4 flex justify-between items-center bg-gradient-to-r from-indigo-600 to-violet-500 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">SB</div>
          <h1 className="text-xl font-semibold">SkillBridge AI</h1>
        </div>
        <nav className="flex items-center gap-3">
          <button onClick={()=>setView('landing')} className="px-3 py-1">Home</button>
          <button onClick={()=>setView('assessment')} className="px-3 py-1">Assessment</button>
          <button onClick={()=>setView('results')} className="px-3 py-1">Results</button>
          <button onClick={()=>setView('roadmap')} className="px-3 py-1">Roadmap</button>
          <button onClick={()=>setView('interview')} className="px-3 py-1">Interview Coach</button>
          <button onClick={()=>setDark(d=>!d)} className="ml-3 px-3 py-1 bg-white/20 rounded">{dark? 'Light' : 'Dark'}</button>
        </nav>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        {view==='landing' && <Landing onStart={()=>setView('assessment')}/>} 
        {view==='assessment' && <Assessment onComplete={()=>setView('results')}/>}
        {view==='results' && <Results/>}
        {view==='roadmap' && <Roadmap/>}
        {view==='interview' && <Interview/>}
      </main>
    </div>
  )
}
