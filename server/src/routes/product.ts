import express from 'express';
import Product from '../models/Product';

const router = express.Router();

/* ---------- POST /api/product ---------- */
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
});

/* ---------- GET /api/product ---------- */
router.get('/', async (_req, res) => {
  res.json(await Product.find());
});

export default router;