import React from 'react'
export default function ScoreCircle({value}){
  const pct = Math.max(0,Math.min(100,value))
  return (
    <div className="w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-500 to-violet-500 text-white">
      <div className="text-lg font-bold">{pct}</div>
    </div>
  )
}
