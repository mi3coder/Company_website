import mongoose from 'mongoose'
const serviceSchema = new mongoose.Schema({ number: String, title: String, copy: String }, { timestamps: true })
export default mongoose.model('Service', serviceSchema)
