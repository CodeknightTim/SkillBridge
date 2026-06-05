module.exports = function(req,res,next){
  // demo middleware: accept any token
  const auth = req.headers.authorization
  if(!auth) return res.status(401).json({error:'unauthorized'})
  next()
}
