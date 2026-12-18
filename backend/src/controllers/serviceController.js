import SiteContent from '../models/SiteContent.js'
import { defaultContent } from '../utils/defaults.js'
export async function listServices(_request, response) { const content = await SiteContent.findOne({ key: 'homepage' }).lean(); response.json(content?.services || defaultContent.services) }
