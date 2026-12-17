import mongoose from "mongoose";
import { config } from "dotenv";

// Next.js gives pre-existing shell environment variables priority over
// .env.local. A stale shell-level MONGODB_URI (for example localhost) would
// otherwise shadow the project's .env.local URI. Prefer .env.local, matching
// the override used in lib/dbSeed.ts.
config({ path: ".env.local", override: true });

const DEFAULT_MONGODB_URI = "mongodb://localhost:27017/jewellers";

function getMongoUri() {
  return process.env.MONGODB_URI || DEFAULT_MONGODB_URI;
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as unknown as {
  mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalForMongoose.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!globalForMongoose.mongooseCache) {
  globalForMongoose.mongooseCache = cached;
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  const uri = getMongoUri();

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export const connectDB = connectToDatabase;
export { mongoose };
export default connectToDatabase;
