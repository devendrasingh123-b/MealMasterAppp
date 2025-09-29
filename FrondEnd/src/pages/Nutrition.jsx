import React, { useState } from "react";
import ProgressBar from "../components/ProgressBar.jsx";
import "../styles/nutrition.css";

// Dummy food database (later fetch from real API)
const FOOD_DB = [
  { name: "Apple", calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { name: "Chicken Breast", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Rice (1 cup)", calories: 200, protein: 4, carbs: 45, fat: 0.5 },
];

export default function Nutrition() {
  const [loggedFoods, setLoggedFoods] = useState([]);
  const [foodName, setFoodName] = useState("");
  const [caloriesGoal, setCaloriesGoal] = useState(2000); // example goals
  const [proteinGoal, setProteinGoal] = useState(100);
  const [carbsGoal, setCarbsGoal] = useState(250);
  const [fatGoal, setFatGoal] = useState(70);

  // Add food to log
  const addFood = (food) => {
    setLoggedFoods([...loggedFoods, food]);
    setFoodName(""); // reset input
  };

  // Compute totals
  const totalCalories = loggedFoods.reduce((sum, f) => sum + f.calories, 0);
  const totalProtein = loggedFoods.reduce((sum, f) => sum + f.protein, 0);
  const totalCarbs = loggedFoods.reduce((sum, f) => sum + f.carbs, 0);
  const totalFat = loggedFoods.reduce((sum, f) => sum + f.fat, 0);

  return (
    <div className="nutrition-page">
      <h2>Food Logging</h2>

      {/* Search or manual input */}
      <div className="food-input">
        <input
          type="text"
          placeholder="Enter food name"
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
        />
        <button
          onClick={() => {
            const found = FOOD_DB.find(f => f.name.toLowerCase() === foodName.toLowerCase());
            if (found) addFood(found);
            else alert("Food not found in database. Please add manually.");
          }}
        >
          Add Food
        </button>
      </div>

      {/* Logged foods list */}
      <ul className="logged-foods">
        {loggedFoods.map((food, index) => (
          <li key={index}>
            {food.name} - {food.calories} cal | {food.protein}g protein | {food.carbs}g carbs | {food.fat}g fat
          </li>
        ))}
      </ul>

      {/* Nutrition Dashboard */}
      <h3>Nutrition Dashboard</h3>
      <ProgressBar label="Calories" value={totalCalories} goal={caloriesGoal} color="#3cb371" />
      <ProgressBar label="Protein" value={totalProtein} goal={proteinGoal} color="#f4a261" />
      <ProgressBar label="Carbs" value={totalCarbs} goal={carbsGoal} color="#2a9d8f" />
      <ProgressBar label="Fat" value={totalFat} goal={fatGoal} color="#e76f51" />
    </div>
  );
}
