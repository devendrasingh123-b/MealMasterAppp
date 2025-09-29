import mongoose from "mongoose";

const mealSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, required: true },
  mealType: { type: String, enum: ["breakfast","lunch","dinner","snack"], required: true },
  recipe: { type: mongoose.Schema.Types.ObjectId, ref: "Recipe" }
}, { timestamps: true });

export default mongoose.model("Meal", mealSchema);
