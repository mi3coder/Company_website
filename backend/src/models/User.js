import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({ email: { type: String, unique: true }, role: { type: String, default: 'admin' } }, { timestamps: true })
export default mongoose.model('User', userSchema)
