import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dietaryRestrictions: [String], // e.g., vegan, gluten-free
  fitnessGoal: String, // weight loss, muscle gain
  cuisines: [String]
}, { timestamps: true });

export default mongoose.model("Profile", profileSchema);
