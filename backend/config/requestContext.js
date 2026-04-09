const { AsyncLocalStorage } = require('node:async_hooks')

// Create a single shared context store
const requestContext = new AsyncLocalStorage()

module.exports = requestContext