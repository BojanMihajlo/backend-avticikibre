import express from "express";
import DiecastCar from "../models/DiecastCar.js";
import RealCar from "../models/RealCar.js";

const router = express.Router();

// Променлива во меморија (само за едно покренување на сервер)
// Може да се замени со Mongo field ако сакаш да биде persistent
let lastCarOfWeek = null;
let lastCarOfWeekDate = null;

router.get("/car-of-the-week", async (req, res) => {
  try {
    const todayStr = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    // Ако е нов ден или нема избрано
    if (!lastCarOfWeek || lastCarOfWeekDate !== todayStr) {
      const pickType = Math.random() < 0.5 ? "diecast" : "real";
      let car;

      if (pickType === "diecast") {
        const count = await DiecastCar.countDocuments();
        const random = Math.floor(Math.random() * count);
        car = await DiecastCar.findOne().skip(random);
      } else {
        const count = await RealCar.countDocuments();
        const random = Math.floor(Math.random() * count);
        car = await RealCar.findOne().skip(random);
      }

      lastCarOfWeek = { type: pickType, car };
      lastCarOfWeekDate = todayStr;
    }

    res.json(lastCarOfWeek);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load Car of the Week" });
  }
});

export default router;
