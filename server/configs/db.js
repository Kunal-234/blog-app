import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("✅ MongoDB connected successfully");
        });

        mongoose.connection.on('error', (err) => {
            console.error("❌ MongoDB connection error:", err);
        });

        mongoose.connection.on('disconnected', () => {
            console.warn("⚠️ MongoDB disconnected");
        });

        await mongoose.connect(`${process.env.MONGO_URI}/quickblog`, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

    } catch (error) {
        console.error("❌ Failed to connect to MongoDB:", error.message);
    }
};

export default connectDB;
