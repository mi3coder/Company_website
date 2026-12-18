import Contact from '../models/Contact.js'
import { databaseReady } from '../config/database.js'
export async function createContact(request, response) { if (!databaseReady()) return response.status(503).json({ message: 'Database is not connected yet. Add MONGODB_URI to .env.' }); const { name, email, service, message } = request.body; if (!name || !email || !service || !message) return response.status(400).json({ message: 'Please complete all fields.' }); const contact = await Contact.create({ name, email, service, message }); response.status(201).json({ message: 'Your enquiry has been received.', id: contact.id }) }
export async function listContacts(_request, response) { if (!databaseReady()) return response.json([]); response.json(await Contact.find().sort({ createdAt: -1 }).lean()) }
