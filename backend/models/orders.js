const db = require('../config/dbconnection')

//////////////////////////////////////////////////////
// 📦 GET ALL
//////////////////////////////////////////////////////
exports.getAll = () => {
  return db.query('SELECT * FROM "Orders"')
}

//////////////////////////////////////////////////////
// ➕ CREATE
//////////////////////////////////////////////////////
exports.create = (title, amount) => {

  if (!title || amount == null) {
    throw new Error('Invalid input')
  }

  return db.query(
    'INSERT INTO "Orders" ("title", "amount") VALUES ($1, $2) RETURNING *',
    [title, amount]
  )
}