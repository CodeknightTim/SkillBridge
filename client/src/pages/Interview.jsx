import React, {useState} from 'react'
export default function Interview(){
  const [messages,setMessages] = useState([])
  const [input,setInput] = useState('')
  function send(){
    if(!input) return
    const userMsg = {from:'user', text: input}
    setMessages(m=>[...m, userMsg])
    setInput('')
    setTimeout(()=> setMessages(m=>[...m, {from:'ai', text: 'Feedback: Good start. Tip: be specific about project impact and metrics.'}]), 600)
  }
  return (
    <div className="glass p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">AI Interview Coach</h2>
      <div className="h-[320px] overflow-y-auto p-3 space-y-3 border rounded mb-4">
        {messages.map((m,i)=> (
          <div key={i} className={m.from==='ai'?'text-left':'text-right'}>
            <div className={`inline-block p-2 rounded ${m.from==='ai'? 'bg-slate-700/40':'bg-gradient-to-r from-indigo-600 to-violet-500 text-white'}`}>{m.text}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 p-3 rounded border bg-transparent" placeholder="Answer: Tell me about a time..." />
        <button onClick={send} className="px-4 py-2 bg-indigo-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}
