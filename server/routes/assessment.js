const express = require('express')
const router = express.Router()

router.post('/', (req,res)=>{
  // delegate to main server demo
  res.status(501).json({ error: 'Use top-level /api/assessment in demo server.js' })
})

module.exports = router
