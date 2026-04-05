import mongoose from "mongoose";


const BookSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    image: String,
    title: String
}, { timestamps: true })
export const Book = mongoose.model('Book', BookSchema);