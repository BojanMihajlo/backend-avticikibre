import express from "express";
import RealCar from "../models/RealCar.js";

const router = express.Router();

/**
 * GET /api/cars
 * Сите real cars
 */
router.get("/", async (req, res) => {
  try {
    const cars = await RealCar.find().sort({ releasedAt: -1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/cars/show
 
 */
router.get("/show", async (req, res) => {
  try {
    const cars = await RealCar.find()
      .sort({ releasedAt: -1 })
      .limit(10);

    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
