import React from 'react'
export default function Navbar(){
  return (
    <header className="p-4 flex justify-between items-center bg-gradient-to-r from-indigo-600 to-violet-500 text-white">
      <div className="flex items-center gap-3"><div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">SB</div><strong>SkillBridge AI</strong></div>
      <nav className="flex gap-3"><a>Home</a><a>Assessment</a><a>Results</a></nav>
    </header>
  )
}
