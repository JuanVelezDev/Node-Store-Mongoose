import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();


const MONGO_URL = process.env.MONGO_URL;

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URL as string);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("MongoDB connection error:", error);
        process.exit(1);
    }
};