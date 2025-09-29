import express from "express";
import Profile from "../models/Profile.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create/Update Profile
router.post("/", verifyToken, async (req,res) => {
  const { dietaryRestrictions, fitnessGoal, cuisines } = req.body;
  try {
    let profile = await Profile.findOne({ user: req.userId });
    if(profile){
      profile.dietaryRestrictions = dietaryRestrictions;
      profile.fitnessGoal = fitnessGoal;
      profile.cuisines = cuisines;
      await profile.save();
    } else {
      profile = new Profile({ user: req.userId, dietaryRestrictions, fitnessGoal, cuisines });
      await profile.save();
    }
    res.json(profile);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

// Get Profile
router.get("/", verifyToken, async (req,res) => {
  try {
    const profile = await Profile.findOne({ user: req.userId }).populate("user", "name email");
    res.json(profile);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

export default router;
