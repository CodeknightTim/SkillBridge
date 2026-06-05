const express = require('express')
const router = express.Router()

router.get('/:id', (req,res)=>{
  res.json({ roadmap: [ { title:'Learn fundamentals', weeks:2 }, { title:'Build project', weeks:3 } ] })
})

module.exports = router
