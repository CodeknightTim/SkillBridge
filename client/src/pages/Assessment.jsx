import React, {useState} from 'react'
const SKILLS = ["Communication","Data Structures","Algorithms","Web Dev","Databases","Machine Learning"]
export default function Assessment({onComplete}){
  const [step,setStep]=useState(0)
  const [name,setName]=useState(localStorage.getItem('sb_name')||'')
  const [skills,setSkills]=useState(()=>{
    const saved = localStorage.getItem('sb_skills')
    return saved? JSON.parse(saved) : Object.fromEntries(SKILLS.map(s=>[s,50]))
  })
  function updateSkill(k,v){ const n={...skills,[k]:v}; setSkills(n); localStorage.setItem('sb_skills', JSON.stringify(n)); }
  function next(){ localStorage.setItem('sb_name', name); if(step<2) setStep(s=>s+1); else onComplete() }
  return (
    <div className="max-w-3xl mx-auto glass p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Assessment</h2>
      <div className="w-full bg-slate-200/20 h-2 rounded">
        <div className="h-2 rounded bg-gradient-to-r from-indigo-600 to-violet-500" style={{width: `${((step+1)/3)*100}%`}}/>
      </div>
      {step===0 && (
        <div>
          <label className="block text-sm font-medium mb-2">Full name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-3 rounded border bg-transparent" placeholder="Jane Student"/>
        </div>
      )}
      {step===1 && (
        <div>
          <p className="mb-3 text-sm text-slate-400">Rate your skills (0–100)</p>
          <div className="grid gap-3">
            {SKILLS.map(s=> (
              <div key={s} className="p-3 rounded border flex items-center justify-between">
                <div>
                  <div className="font-medium">{s}</div>
                  <div className="text-xs text-slate-400">Confidence</div>
                </div>
                <input type="range" min={0} max={100} value={skills[s]} onChange={e=>updateSkill(s, Number(e.target.value))}/>
              </div>
            ))}
          </div>
        </div>
      )}
      {step===2 && (
        <div>
          <label className="block text-sm font-medium mb-2">Resume / Portfolio link (optional)</label>
          <input className="w-full p-3 rounded border bg-transparent" placeholder="https://github.com/username/project" />
          <p className="mt-3 text-sm text-slate-400">Add a goal or target role to personalize your roadmap.</p>
          <input className="w-full p-3 rounded border bg-transparent mt-2" placeholder="Target role e.g., Junior Data Scientist" />
        </div>
      )}
      <div className="flex justify-between">
        <button disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))} className="px-4 py-2 bg-slate-200/10 rounded">Back</button>
        <button onClick={next} className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-500 text-white rounded">{step<2? 'Next':'Submit'}</button>
      </div>
    </div>
  )
}
