import express from 'express'

const app = express()
const PORT = 5000

// This lets Express read JSON data sent in req.body
app.use(express.json())

// ---------- Home and test routes (from Step 12) ----------
app.get('/', (req, res) => {
  res.send('TravelGo backend is running! 🚀')
})

app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from the TravelGo API', status: 'ok' })
})

// ---------- Practice API (temporary, only for learning) ----------
let practicePackages = [
  { id: 1, name: 'Bali Paradise Escape', price: 45000 },
  { id: 2, name: 'Romantic Paris Getaway', price: 95000 },
]
let nextId = 3

// GET: read all packages
app.get('/api/practice', (req, res) => {
  res.json(practicePackages)
})

// GET: read one package by id
app.get('/api/practice/:id', (req, res) => {
  const item = practicePackages.find((p) => p.id === Number(req.params.id))

  if (!item) {
    return res.status(404).json({ message: 'Package not found' })
  }

  res.json(item)
})

// POST: create a new package
app.post('/api/practice', (req, res) => {
  const newItem = {
    id: nextId++,
    name: req.body.name,
    price: req.body.price,
  }

  practicePackages.push(newItem)
  res.status(201).json(newItem)
})

// PUT: update a package
app.put('/api/practice/:id', (req, res) => {
  const item = practicePackages.find((p) => p.id === Number(req.params.id))

  if (!item) {
    return res.status(404).json({ message: 'Package not found' })
  }

  if (req.body.name) item.name = req.body.name
  if (req.body.price) item.price = req.body.price

  res.json(item)
})

// DELETE: remove a package
app.delete('/api/practice/:id', (req, res) => {
  const item = practicePackages.find((p) => p.id === Number(req.params.id))

  if (!item) {
    return res.status(404).json({ message: 'Package not found' })
  }

  practicePackages = practicePackages.filter(
    (p) => p.id !== Number(req.params.id)
  )

  res.json({ message: 'Package deleted' })
})

// ---------- Start the server ----------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})