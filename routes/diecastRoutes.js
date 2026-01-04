import express from "express";
import DiecastCar from "../models/DiecastCar.js";

const router = express.Router();

/**
 * GET /api/diecast
 * Сите diecast коли
 */
router.get("/", async (req, res) => {
  try {
    const cars = await DiecastCar.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/diecast/show
 * Virtual Car Show (последни 10)
 */
router.get("/show", async (req, res) => {
  try {
    const cars = await DiecastCar.find()
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

