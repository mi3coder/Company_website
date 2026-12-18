import cors from 'cors'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import authRoutes from './routes/authRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import contentRoutes from './routes/contentRoutes.js'
import serviceRoutes from './routes/serviceRoutes.js'
import projectRoutes from './routes/projectRoutes.js'
import { errorMiddleware } from './middleware/errorMiddleware.js'
import { notFoundMiddleware } from './middleware/notFoundMiddleware.js'

const app = express(); const __dirname = path.dirname(fileURLToPath(import.meta.url))
app.use(cors()); app.use(express.json()); app.get('/api/health', (_request, response) => response.json({ ok: true, service: 'MI3 CODER API' }))
app.use('/api/auth', authRoutes); app.use('/api/contact', contactRoutes); app.use('/api/contacts', contactRoutes); app.use('/api/site-content', contentRoutes); app.use('/api/services', serviceRoutes); app.use('/api/projects', projectRoutes)
if (process.env.NODE_ENV === 'production') { const clientPath = path.resolve(__dirname, '../../frontend/dist'); app.use(express.static(clientPath)); app.get('*', (_request, response) => response.sendFile(path.join(clientPath, 'index.html'))) }
app.use(notFoundMiddleware); app.use(errorMiddleware)
export default app
