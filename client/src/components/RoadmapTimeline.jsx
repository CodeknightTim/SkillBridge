import React from 'react'
export default function RoadmapTimeline({milestones=[]}){
  return (
    <div className="flex gap-4 overflow-x-auto py-2">
      {milestones.map((m,i)=> (
        <div key={i} className="min-w-[200px] p-3 glass rounded">{m.title}<div className="text-sm text-slate-400">{m.duration}</div></div>
      ))}
    </div>
  )
}
