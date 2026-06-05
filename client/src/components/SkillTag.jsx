import React from 'react'
export default function SkillTag({name,level}){
  return <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm">{name} • {level}%</span>
}
