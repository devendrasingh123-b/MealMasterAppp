import express from "express";
import Recipe from "../models/Recipe.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Recipe (admin/user)
router.post("/", verifyToken, async (req,res) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();
    res.status(201).json(recipe);
  } catch(err){
    res.status(400).json({ msg: err.message });
  }
});

// Get all Recipes
router.get("/", async (req,res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

// Get single Recipe
router.get("/:id", async (req,res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if(!recipe) return res.status(404).json({ msg: "Recipe not found" });
    res.json(recipe);
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

// Update Recipe
router.put("/:id", verifyToken, async (req,res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(recipe);
  } catch(err){
    res.status(400).json({ msg: err.message });
  }
});

// Delete Recipe
router.delete("/:id", verifyToken, async (req,res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.json({ msg: "Recipe deleted" });
  } catch(err){
    res.status(500).json({ msg: err.message });
  }
});

export default router;
