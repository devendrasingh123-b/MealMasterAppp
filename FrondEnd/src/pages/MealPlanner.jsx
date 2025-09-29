// src/pages/MealPlanner.jsx

import React, { useState } from 'react';
import RecipeCard from '../components/RecipeCard.jsx';
import MealSlot from '../components/MealSlot.jsx';
import '../styles/mealplanner.css';

const DUMMY_RECIPES = [
  { id: 1, name: "Veggie Salad", calories: 150, protein: 5, carbs: 20, fat: 6, cuisine: "Indian" },
  { id: 2, name: "Grilled Chicken", calories: 250, protein: 30, carbs: 0, fat: 12, cuisine: "Mediterranean" },
  { id: 3, name: "Pasta Alfredo", calories: 400, protein: 12, carbs: 50, fat: 18, cuisine: "Italian" },
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEALS = ["Breakfast", "Lunch", "Dinner"];

export default function MealPlanner() {
  const [planner, setPlanner] = useState({});
  const [search, setSearch] = useState("");

  const handleAdd = (day, mealType, recipe) => {
    setPlanner(prev => ({
      ...prev,
      [day]: { ...prev[day], [mealType]: recipe }
    }));
  };

  const handleRemove = (day, mealType) => {
    setPlanner(prev => ({
      ...prev,
      [day]: { ...prev[day], [mealType]: null }
    }));
  };

  const filteredRecipes = DUMMY_RECIPES.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="meal-planner-page">
      <h2>Weekly Meal Planner</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="recipe-list">
        {filteredRecipes.map(r => (
          <RecipeCard key={r.id} recipe={r} onAdd={(recipe) => handleAdd("Monday", "Breakfast", recipe)} />
        ))}
      </div>

      <div className="planner-calendar">
        {DAYS.map(day => (
          <div key={day} className="planner-day">
            <h4>{day}</h4>
            {MEALS.map(mealType => (
              <MealSlot
                key={mealType}
                meal={planner[day]?.[mealType]}
                onRemove={() => handleRemove(day, mealType)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
