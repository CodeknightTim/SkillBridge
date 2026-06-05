import React from 'react'
const milestones = [
  {title:'Core fundamentals', duration:'2 weeks'},
  {title:'Project: Build portfolio project', duration:'3 weeks'},
  {title:'Mock interviews & feedback', duration:'1 week'},
  {title:'Apply to roles & networking', duration:'ongoing'}
]
export default function Roadmap(){
  return (
    <div className="glass p-6">
      <h2 className="text-2xl font-semibold mb-4">Personalized Roadmap</h2>
      <div className="flex gap-4 overflow-x-auto py-2">
        {milestones.map((m,i)=> (
          <div key={i} className="min-w-[220px] p-4 glass card-anim">
            <div className="font-semibold">{m.title}</div>
            <div className="text-sm text-slate-400 mt-2">{m.duration}</div>
            <ul className="mt-3 text-sm text-slate-500">
              <li>• Suggested courses</li>
              <li>• Hands-on project</li>
              <li>• Checkpoints</li>
            </ul>
            <button className="mt-3 px-3 py-2 bg-gradient-to-r from-indigo-600 to-violet-500 text-white rounded">Add to calendar</button>
          </div>
        ))}
      </div>
    </div>
  )
}
