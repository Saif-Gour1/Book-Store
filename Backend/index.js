import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import express from 'express';
import bookRoute from './Routes/Book.route.js';
import userRouter from './Routes/user.route.js';
import cors from 'cors';
const app = express();
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

const PORT = process.env.PORT || 8001;
const DB_URL = process.env.DB_URL || 'mongodb+srv://saifgour9389:Saif1234@cluster0.jwwyxpp.mongodb.net/';

// routes
// app.get('/', (req, res) => {
//     res.send('Saif Ali');
// });
app.use('/book', bookRoute);
app.use('/user', userRouter);

const ConnectDB = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log('MongoDB connected successfully:');
        app.listen(PORT, () => {
            console.log(`server is running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

ConnectDB();



