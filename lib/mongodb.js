import mongoose from "mongoose";

const MONGODB_URI =
  "mongodb+srv://alejocalandra18:fVGrcnh7YBROPCcy@nextbackend.qwmdznv.mongodb.net/productos";

if (!MONGODB_URI) throw new Error("Falta la URI de MongoDB");

let cached = global.mongoose || { conn: null, promise: null };
global.mongoose = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;

  cached.promise =
    cached.promise ||
    mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });

  cached.conn = await cached.promise;
  return cached.conn;
}
