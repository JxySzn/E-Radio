import mongoose from "mongoose";

const MONGO_URI = Deno.env.get("MONGO_URI");

if (!MONGO_URI) {
  console.error("❌ Error: MONGO_URI is not defined in the environment.");
  Deno.exit(1);
}

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    const error = err as Error;
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    Deno.exit(1);
  }
};
