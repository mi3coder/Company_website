import mongoose from 'mongoose'
const projectSchema = new mongoose.Schema({ type: String, title: String, tag: String, image: String }, { timestamps: true })
export default mongoose.model('Project', projectSchema)
