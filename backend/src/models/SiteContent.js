import mongoose from 'mongoose'
const siteContentSchema = new mongoose.Schema({ key: { type: String, unique: true, default: 'homepage' }, heroEyebrow: String, heroTitle: String, heroCopy: String, heroImage: String, aboutTitle: String, aboutCopy: String, contactEmail: String, process: [String], services: [{ number: String, title: String, copy: String }], projects: [{ type: String, title: String, tag: String, image: String }] }, { timestamps: true })
export default mongoose.model('SiteContent', siteContentSchema)
