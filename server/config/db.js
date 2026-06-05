// Placeholder for MySQL connection pool. For demo, not used.
module.exports = {
  getPool: () => ({ query: ()=>{ throw new Error('DB not configured in demo') } })
}
