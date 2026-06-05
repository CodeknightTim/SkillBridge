export function scoreColor(score){
  if(score>=80) return 'text-green-500'
  if(score>=50) return 'text-yellow-400'
  return 'text-red-500'
}
export function formatPercent(n){ return `${Math.round(n)}%` }
