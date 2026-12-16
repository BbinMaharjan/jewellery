import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/jewellers";

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export const connectToDatabase = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }

  cached.promise = cached.promise || mongoose.connect(MONGODB_URI, {
    dbName: "jewellers",
    bufferCommands: 0,
  });

  cached.conn = await cached.promise;

  return cached.conn;
};

// Export mongoose for direct use if needed
export { mongoose };