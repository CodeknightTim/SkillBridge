import React from 'react'
export default function CareerCard({role,match}){
  return (
    <div className="p-4 rounded border glass">
      <div className="font-semibold">{role}</div>
      <div className="text-sm text-slate-400">Match: {match}%</div>
      <button className="mt-2 px-3 py-1 bg-indigo-600 text-white rounded">View</button>
    </div>
  )
}
