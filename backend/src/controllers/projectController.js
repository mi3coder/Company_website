import SiteContent from '../models/SiteContent.js'
import { defaultContent } from '../utils/defaults.js'
export async function listProjects(_request, response) { const content = await SiteContent.findOne({ key: 'homepage' }).lean(); response.json(content?.projects || defaultContent.projects) }
