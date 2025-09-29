import express from "express";
import Goal from "../models/Goal.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Set / Update Goals
router.post("/", verifyToken, async (req,res) => {
  try {
    let goal = await Goal.findOne({ user: req.userId });
    if(goal){
      goal = await Goal.findOneAndUpdate({ user: req.userId }, req.body, { new: true });
    } else {
      goal = new Goal({ user: req.userId, ...req.body });
      await goal.save();
    }
    res.json(goal);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

// Get Goals
router.get("/", verifyToken, async (req,res) => {
  try {
    const goal = await Goal.findOne({ user: req.userId });
    res.json(goal);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

export default router;
