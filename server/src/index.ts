import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './utils/db';
import wasteRoutes from './routes/waste';
import productRoutes from './routes/product';

dotenv.config();

const app = express();
connectDB();

/* ---------- middleware ---------- */
app.use(cors());
app.use(express.json());

/* ---------- routes ---------- */
app.use('/api/waste', wasteRoutes);
app.use('/api/product', productRoutes);

/* ---------- start server ---------- */
const PORT = process.env.PORT || 5555;
app.listen(PORT, () => console.log(`Server on ${PORT}`));