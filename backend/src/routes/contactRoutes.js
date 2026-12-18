import { Router } from 'express'
import { createContact, listContacts } from '../controllers/contactController.js'
import requireAdmin from '../middleware/authMiddleware.js'
const router = Router(); router.post('/', createContact); router.get('/', requireAdmin, listContacts); export default router
