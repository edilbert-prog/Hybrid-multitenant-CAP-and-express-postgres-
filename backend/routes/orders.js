const express = require('express')
const router = express.Router()

const Orders = require('../models/orders')

//////////////////////////////////////////////////////
// 📦 GET ALL ORDERS
//////////////////////////////////////////////////////
router.get('/', async (req, res) => {
  try {
    const data = await Orders.getAll()
    res.json(data)
  } catch (e) {
    console.error(e)
    res.status(500).send(e.message)
  }
})

//////////////////////////////////////////////////////
// ➕ CREATE ORDER
//////////////////////////////////////////////////////
router.post('/', async (req, res) => {
  try {
    const { title, amount } = req.body

    const result = await Orders.create(title, amount)

    res.json(result)
  } catch (e) {
    console.error(e)
    res.status(500).send(e.message)
  }
})

module.exports = router