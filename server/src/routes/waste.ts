import express from 'express';
import Waste from '../models/Waste';

const router = express.Router();

/* ---------- GET /api/waste ---------- */
router.get('/', async (_req, res) => {
  res.json(await Waste.find());
});

/* ---------- POST /api/waste ---------- */
router.post('/', async (req, res) => {
  try {
    const waste = await Waste.create(req.body);
    res.status(201).json(waste);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
});

/* ---------- PATCH /api/waste/:id/recycle ---------- */
router.patch('/:id/recycle', async (req, res) => {
  const updated = await Waste.findByIdAndUpdate(
    req.params.id,
    { status: 'Recycled' },
    { new: true }
  );
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
});

export default router;