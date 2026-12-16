import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI is not set. Running without MongoDB persistence.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`MongoDB connection unavailable (${error.message}). Enquiries will not persist until MongoDB is running.`);
    return false;
  }
}

export function getDbStatus() {
  return isConnected && mongoose.connection.readyState === 1;
}
