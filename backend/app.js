const express = require('express')
const requestContext = require('./config/requestContext')

const app = express()

app.use(express.json())

//////////////////////////////////////////////////////
// 🔐 Tenant Context Middleware (FINAL FIX)
//////////////////////////////////////////////////////
app.use((req, res, next) => {
  try {
    let tenant

    //////////////////////////////////////////////////////
    // 🔥 Extract from JWT (Cloud Foundry)
    //////////////////////////////////////////////////////
    const authHeader = req.headers.authorization

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1]

      // decode manually (no library needed)
      const payload = JSON.parse(
        Buffer.from(token.split('.')[1], 'base64').toString()
      )

      tenant = payload.zid
    }

    //////////////////////////////////////////////////////
    // 🔁 Local fallback
    //////////////////////////////////////////////////////
    if (!tenant) {
      tenant = req.headers['x-tenant-id']
    }

    //////////////////////////////////////////////////////
    // ❌ If still missing
    //////////////////////////////////////////////////////
    if (!tenant) {
      return res.status(400).send('Missing tenant')
    }

    const safeTenant = tenant.replace(/[^a-zA-Z0-9_]/g, '_')

    console.log('🏢 Tenant:', safeTenant)

    requestContext.run({ tenant: safeTenant }, next)

  } catch (err) {
    console.error('❌ Tenant middleware error:', err)
    res.status(500).send('Tenant resolution failed')
  }
})

//////////////////////////////////////////////////////
// 🔍 Health Check
//////////////////////////////////////////////////////
app.get('/test', (req, res) => {
  res.send('Backend working ✅')
})

//////////////////////////////////////////////////////
// 📦 Routes
//////////////////////////////////////////////////////
app.use('/orders', require('./routes/orders'))

//////////////////////////////////////////////////////
// ❌ Error Handler
//////////////////////////////////////////////////////
app.use((err, req, res, next) => {
  console.error('🔥 Backend error:', err)
  res.status(500).json({ error: err.message })
})

module.exports = app