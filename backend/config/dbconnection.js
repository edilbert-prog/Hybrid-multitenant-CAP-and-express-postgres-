const cds = require('@sap/cds')
const requestContext = require('./requestContext')

//////////////////////////////////////////////////////
// 🔥 MAIN QUERY FUNCTION (CAP DB)
//////////////////////////////////////////////////////
async function query(sql, params = []) {
  const store = requestContext.getStore()
  const tenant = store?.tenant

  if (!tenant) {
    throw new Error('Tenant not found in request context')
  }

  const safeTenant = tenant.replace(/[^a-zA-Z0-9_]/g, '_')

  const db = await cds.connect.to('db')

  // 🔥 Switch schema per request
  await db.run(`SET search_path TO "${safeTenant}"`)

  const result = await db.run(sql, params)

  return result
}

module.exports = { query }