import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  ingredients: [String],
  calories: Number,
  carbs: Number,
  protein: Number,
  fat: Number,
  cuisine: String,
  mealType: { type: String, enum: ["breakfast","lunch","dinner","snack"] }
}, { timestamps: true });

export default mongoose.model("Recipe", recipeSchema);
