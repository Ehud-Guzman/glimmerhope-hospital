// config/db.js
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);
const dbName = process.env.MONGODB_DB || "stirling-hospital";
let db;

export async function connectDB() {
  try {
    await client.connect();
    // Stirling Hospital's application database
    db = client.db(dbName);
    console.log(`✅ MongoDB connected to ${dbName}`);
    return db;
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

// Helper to get db instance anywhere
export const getDb = () => {
  if (!db) throw new Error("Database not initialized. Call connectDB first.");
  return db;
};
