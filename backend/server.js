import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import mealRoutes from "./routes/meals.js";
import recipeRoutes from "./routes/recipes.js";
import nutritionRoutes from "./routes/nutrition.js";  // new
import goalsRoutes from "./routes/goals.js";          // new

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/nutrition", nutritionRoutes);  // added
app.use("/api/goals", goalsRoutes);          // added

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
