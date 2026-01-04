import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import diecastRoutes from "./routes/diecastRoutes.js";
import realCarRoutes from "./routes/realCarRoutes.js";
import showRoutes from "./routes/showRoutes.js";

dotenv.config();

const app = express();

/* =======================
   Middleware
======================= */
app.use(cors());
app.use(express.json());

/* =======================
   Fix __dirname (ES modules)
======================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =======================
   Static files (images)
======================= */
app.use("/images", express.static(path.join(__dirname, "public/images")));

/* =======================
   MongoDB
======================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

/* =======================
   Routes
======================= */
app.use("/api/diecast", diecastRoutes);
app.use("/api/cars", realCarRoutes);
app.use("/api/show", showRoutes);

/* =======================
   Health check
======================= */
app.get("/", (req, res) => {
  res.send("API is running");
});

/* =======================
   Server
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
