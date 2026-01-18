const { MongoClient } = require('mongodb')

const uri = process.env.MONGO_URI

if (!uri) {
  throw new Error('❌ MONGO_URI not defined in environment variables')
}

let client
let db

async function connectDB() {
  if (db) return db

  if (!client) {
    client = new MongoClient(uri)
  }

  await client.connect()
  db = client.db() // uses DB name from connection string

  console.log('✅ MongoDB connected')
  return db
}

module.exports = connectDB
