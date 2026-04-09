const cds = require('@sap/cds')
const axios = require('axios')

//////////////////////////////////////////////////////
// 🌐 Resolve backend URL (CF + local)
//////////////////////////////////////////////////////
function getBackendUrl(req) {
  const host = req.headers['x-forwarded-host'] || req.headers.host
  const protocol = req.headers['x-forwarded-proto'] || 'http'
  return `${protocol}://${host}`
}

module.exports = cds.service.impl(function () {

  //////////////////////////////////////////////////////
  // 👋 Welcome
  //////////////////////////////////////////////////////
  this.on('Welcome', (req) => {
    return `Welcome ${req.tenant} 🚀`
  })

  //////////////////////////////////////////////////////
  // 📥 READ Orders
  //////////////////////////////////////////////////////
  this.on('READ', 'Orders', async (req) => {
    const baseUrl = getBackendUrl(req)

    const res = await axios.get(`${baseUrl}/backend/orders`, {
      headers: {
        'x-tenant-id': req.tenant
      }
    })

    return res.data
  })

  //////////////////////////////////////////////////////
  // 📤 CREATE Orders
  //////////////////////////////////////////////////////
  this.on('CREATE', 'Orders', async (req) => {
    const baseUrl = getBackendUrl(req)

    const res = await axios.post(
      `${baseUrl}/backend/orders`,
      req.data,
      {
        headers: {
          'x-tenant-id': req.tenant
        }
      }
    )

    return res.data
  })

})