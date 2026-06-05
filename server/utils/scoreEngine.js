exports.calculateReadiness = function(skills){
  const vals = Object.values(skills||{}).map(n=>Number(n)||0)
  if(vals.length===0) return 0
  return Math.round((vals.reduce((a,b)=>a+b,0) / (vals.length * 100)) * 100)
}
