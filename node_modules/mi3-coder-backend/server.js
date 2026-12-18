import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = process.env.PORT || 5000
const __dirname = path.dirname(fileURLToPath(import.meta.url))

app.use(cors())
app.use(express.json())

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
  service: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
}, { timestamps: true })

const Contact = mongoose.model('Contact', contactSchema)

function requireAdmin(request, response, next) {
  const adminKey = process.env.ADMIN_KEY || (process.env.NODE_ENV !== 'production' ? 'change-this-admin-key' : null)
  if (!adminKey || request.get('x-admin-key') !== adminKey) {
    return response.status(401).json({ message: 'Admin access required.' })
  }
  next()
}

app.get('/api/health', (_request, response) => response.json({ ok: true, service: 'MI3 CODER API' }))

app.post('/api/contact', async (request, response) => {
  try {
    if (mongoose.connection.readyState !== 1) return response.status(503).json({ message: 'Database is not connected yet. Add MONGODB_URI to .env.' })
    const { name, email, service, message } = request.body
    if (!name || !email || !service || !message) return response.status(400).json({ message: 'Please complete all fields.' })
    const contact = await Contact.create({ name, email, service, message })
    return response.status(201).json({ message: 'Your enquiry has been received.', id: contact.id })
  } catch (error) {
    console.error('Contact submission failed:', error.message)
    return response.status(500).json({ message: 'Unable to save your enquiry right now.' })
  }
})

app.get('/api/contacts', requireAdmin, async (_request, response) => {
  try {
    if (mongoose.connection.readyState !== 1) return response.json([])
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean()
    return response.json(contacts)
  } catch (error) {
    console.error('Contact lookup failed:', error.message)
    return response.status(500).json({ message: 'Unable to load enquiries.' })
  }
})

if (process.env.NODE_ENV === 'production') {
  const clientPath = path.resolve(__dirname, '../frontend/dist')
  app.use(express.static(clientPath))
  app.get('*', (_request, response) => response.sendFile(path.join(clientPath, 'index.html')))
}

async function startServer() {
  if (!process.env.MONGODB_URI) console.warn('MONGODB_URI is not set. Add it to .env before submitting enquiries.')
  else {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected')
  }
  app.listen(port, () => console.log(`MI3 CODER API running on http://localhost:${port}`))
}

startServer().catch((error) => {
  console.error('Unable to start API:', error.message)
  process.exit(1)
})
