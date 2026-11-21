import mongoose from "mongoose";
import dns from "dns";

// Ensure DNS resolvers work reliably on Windows
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {
  // Ignore if restricted
}

const DIRECT_URI = "mongodb://growwithaii071_db_user:q65MMJlycYXtRP7K@ac-ihafete-shard-00-00.wlwobgk.mongodb.net:27017,ac-ihafete-shard-00-01.wlwobgk.mongodb.net:27017,ac-ihafete-shard-00-02.wlwobgk.mongodb.net:27017/medicon?ssl=true&replicaSet=atlas-k4j8uu-shard-0&authSource=admin&retryWrites=true&w=majority";
const MONGODB_URI = process.env.MONGODB_URI || DIRECT_URI;

interface CachedConnection {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: CachedConnection | undefined;
}

let cached: CachedConnection = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    };

    // Primary connection attempt
    cached.promise = mongoose.connect(MONGODB_URI, opts).catch(async (err) => {
      // If Windows DNS SRV lookup failed (querySrv ECONNREFUSED), automatically retry with direct cluster replica set nodes
      if (err && (err.code === "ECONNREFUSED" || String(err).includes("querySrv"))) {
        console.warn("Retrying MongoDB connection with direct replica set hosts to bypass Windows SRV issue...");
        return mongoose.connect(DIRECT_URI, opts);
      }
      throw err;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
