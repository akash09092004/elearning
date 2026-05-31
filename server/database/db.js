import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    console.log("DB_URL =", process.env.DB_URL);
    await mongoose.connect(process.env.DB_URL);
    console.log("Database Connected");
  } catch (error) {
    console.log("Database connection error:", error);
    process.exit(1);
  }
};