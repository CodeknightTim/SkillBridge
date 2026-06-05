import React from 'react'
export default function ChatBubble({from, children}){
  return (
    <div className={from==='ai'? 'text-left':'text-right'}>
      <div className={`inline-block p-2 rounded ${from==='ai'? 'bg-slate-700/40':'bg-indigo-600 text-white'}`}>{children}</div>
    </div>
  )
}
