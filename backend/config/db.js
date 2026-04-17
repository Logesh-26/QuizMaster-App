import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://vkhari040_db_user:1JnWTVRdvcrbJ44L@cluster0.mgoz5z4.mongodb.net/QuizApp")
        .then(() => {
            console.log("DB connected")
        })
};