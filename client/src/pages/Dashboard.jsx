import React from 'react'
import ScoreCircle from '../components/ScoreCircle'
export default function Dashboard(){
  const score = 65
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="glass p-6"><h3 className="font-semibold">Welcome</h3><p className="text-sm text-slate-400">Overview of your readiness</p></div>
      <div className="glass p-6 col-span-2 flex items-center gap-4"><ScoreCircle value={score}/><div><h4 className="text-xl font-semibold">Readiness</h4><p className="text-sm text-slate-400">{score}/100</p></div></div>
    </div>
  )
}
