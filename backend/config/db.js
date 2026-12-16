import mongoose from 'mongoose';

let cachedPromise = null;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI is not set. Running without MongoDB persistence.');
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
      })
      .then(() => {
        console.log(`MongoDB connected: ${mongoose.connection.host}`);
        return true;
      })
      .catch((error) => {
        cachedPromise = null;
        console.warn(
          `MongoDB connection unavailable (${error.message}). Enquiries will not persist until MongoDB is running.`
        );
        return false;
      });
  }

  return cachedPromise;
}

export function getDbStatus() {
  return mongoose.connection.readyState === 1;
}
