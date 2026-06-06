import React from 'react'
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'
import { Radar } from 'react-chartjs-2'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)
const DEFAULT_SKILLS = ["Communication","Data Structures","Algorithms","Web Dev","Databases","Machine Learning"]
export default function Results(){
  const assessment = JSON.parse(localStorage.getItem('sb_assessment')||'{}')
  const skills = JSON.parse(localStorage.getItem('sb_skills')||'{}')
  const skillLabels = assessment?.skillLabels?.length ? assessment.skillLabels : DEFAULT_SKILLS
  const score = Math.round((Object.values(skills).reduce((a,b)=>a+(b||0),0) / (skillLabels.length*100)) * 100)
  const gaps = skillLabels.map(s=>({name:s, value: 100 - (skills[s]||30)})).sort((a,b)=>b.value-a.value)
  const data = { labels: skillLabels, datasets: [{ label: 'Proficiency', data: skillLabels.map(s=>skills[s]||30), backgroundColor: 'rgba(79,70,229,0.2)', borderColor: 'rgba(79,70,229,0.9)' }] }
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="glass p-6 col-span-1">
        <h3 className="text-lg font-semibold">Readiness Score</h3>
        <div className="text-5xl font-bold my-4">{score}<span className="text-sm text-slate-400">/100</span></div>
        <p className="text-sm text-slate-400">Estimated readiness for {assessment?.roleLabel || (assessment?.roleId ? assessment.roleId.replace(/-/g, ' ') : 'entry-level roles')}.</p>
        {assessment?.backgroundLabel && <p className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-500">Background: {assessment.backgroundLabel}</p>}
      </div>
      <div className="glass p-6 col-span-2">
        <h3 className="font-semibold">Skill Radar</h3>
        <div className="w-full max-w-xl">
          <Radar data={data}/>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          {gaps.slice(0,6).map(g=> (
            <div key={g.name} className="p-3 rounded border flex justify-between items-center">
              <div>
                <div className="font-medium">{g.name}</div>
                <div className="text-xs text-slate-400">Missing {g.value}%</div>
              </div>
              <button className="px-3 py-1 bg-sky-500 text-white rounded">Learn</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
