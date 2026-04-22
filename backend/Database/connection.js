import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(
          "mongodb+srv://sujal_db_user:rasengan@sujaldb.jpm4zak.mongodb.net/sujalDB?retryWrites=true&w=majority"
        );
        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("mongo error: ",error);
    }
};