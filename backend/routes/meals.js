import express from "express";
import Meal from "../models/Meal.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Meal to Planner
router.post("/", verifyToken, async (req,res) => {
  try {
    const meal = new Meal({ ...req.body, user: req.userId });
    await meal.save();
    res.status(201).json(meal);
  } catch(err){
    res.status(400).json({ msg: err.message });
  }
});

// Get Meals for User (weekly/monthly)
router.get("/", verifyToken, async (req,res) => {
  try {
    const meals = await Meal.find({ user: req.userId }).populate("recipe");
    res.json(meals);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

// Update Meal
router.put("/:id", verifyToken, async (req,res) => {
  try {
    const meal = await Meal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(meal);
  } catch(err){
    res.status(400).json({ msg: err.message });
  }
});

// Delete Meal
router.delete("/:id", verifyToken, async (req,res) => {
  try {
    await Meal.findByIdAndDelete(req.params.id);
    res.json({ msg: "Meal deleted" });
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

export default router;
