import React from 'react';
import '../styles/mealplanner.css';

export default function RecipeCard({ recipe, onAdd }) {
  return (
    <div className="recipe-card">
      <h4>{recipe.name}</h4>
      <p>Cuisine: {recipe.cuisine}</p>
      <p>Calories: {recipe.calories} kcal</p>
      <p>Protein: {recipe.protein}g | Carbs: {recipe.carbs}g | Fat: {recipe.fat}g</p>
      <button className="btn primary" onClick={() => onAdd(recipe)}>Add to Planner</button>
    </div>
  );
}
