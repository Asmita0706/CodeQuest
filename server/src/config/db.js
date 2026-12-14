
import mongoose from "mongoose";

export async function connectDB() {
  const mode = process.env.DATABASE_MODE || "local";

  const uri =
    mode === "atlas"
      ? process.env.MONGODB_URI_ATLAS
      : process.env.MONGODB_URI_LOCAL;

  if (!uri) {
    throw new Error(`MongoDB URI missing for ${mode} environment`);
  }

  await mongoose.connect(uri);

  console.log(`MongoDB connected successfully (${mode})`);
}
