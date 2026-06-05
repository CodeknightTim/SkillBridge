const express = require('express')
const router = express.Router()

router.post('/message', (req,res)=>{
  res.json({ reply: `Mock AI feedback: concise tip for '${req.body.message.slice(0,40)}'` })
})

module.exports = router
