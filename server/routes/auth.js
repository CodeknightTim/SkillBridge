const express = require('express')
const router = express.Router()

router.post('/register', (req,res)=>{
  // demo: echo back
  res.json({ success:true, user: { id:1, name: req.body.name, email: req.body.email } })
})

router.post('/login', (req,res)=>{
  // demo: return fake token
  res.json({ token: 'demo-token', user: { id:1, email: req.body.email } })
})

module.exports = router
