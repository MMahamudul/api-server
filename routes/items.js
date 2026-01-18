const router = require('express').Router()
const { ObjectId } = require('mongodb')
const connectDB = require('../db')

router.get('/', async (req, res) => {
  const db = await connectDB()
  const items = await db.collection('items').find().toArray()
  res.json(items)
})

router.get('/:id', async (req, res) => {
  const db = await connectDB()
  const item = await db
    .collection('items')
    .findOne({ _id: new ObjectId(req.params.id) })

  res.json(item)
})

router.post('/', async (req, res) => {
  const db = await connectDB()
  const result = await db.collection('items').insertOne(req.body)
  res.status(201).json(result)
})

module.exports = router
