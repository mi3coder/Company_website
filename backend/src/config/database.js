import mongoose from 'mongoose'

export async function connectDatabase() {
  if (!process.env.MONGODB_URI) { console.warn('MONGODB_URI is not set. The site will use default content until MongoDB is configured.'); return false }
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('MongoDB connected')
  return true
}

export function databaseReady() { return mongoose.connection.readyState === 1 }
