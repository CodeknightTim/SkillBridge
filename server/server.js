const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

// Simple in-memory store for demo
const assessments = {}
let idCounter = 1

app.post('/api/assessment', (req, res)=>{
  const id = idCounter++
  const payload = req.body
  assessments[id] = payload
  res.json({ assessmentId: id })
})

app.get('/api/assessment/:id/results', (req,res)=>{
  const id = req.params.id
  const payload = assessments[id]
  if(!payload) return res.status(404).json({error:'not found'})
  // simple readiness calc
  const skills = payload.skills || {}
  const vals = Object.values(skills).map(n=>Number(n)||0)
  const score = Math.round((vals.reduce((a,b)=>a+b,0) / (vals.length * 100)) * 100)
  res.json({ score, skills })
})

app.post('/api/interview/message', (req,res)=>{
  const { message } = req.body
  // mock AI reply
  res.json({ reply: `Mock AI feedback: concise tip for '${message.slice(0,40)}'` })
})

app.get('/api/roadmap/:id', (req,res)=>{
  // return simple roadmap
  res.json({ roadmap: [ { title:'Learn fundamentals', weeks:2 }, { title:'Build project', weeks:3 } ] })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Server running on port', PORT))
