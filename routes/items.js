const router = require('express').Router()
const { ObjectId } = require('mongodb')
const connectDB = require('../db')

router.get('/', async (req, res) => {
  try {
    const db = await connectDB()

    console.log('Using DB:', db.databaseName)

    const collections = await db.listCollections().toArray()
    console.log('Collections:', collections.map(c => c.name))

    const items = await db.collection('items').find().toArray()
    console.log('Items found:', items.length)

    res.json(items)
  } catch (err) {
    console.error('Error in GET /items:', err)
    res.status(500).json({ error: 'Server error' })
  }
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

