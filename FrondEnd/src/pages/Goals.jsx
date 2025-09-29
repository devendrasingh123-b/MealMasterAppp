import React, { useState } from "react";
import ProgressBar from "../components/ProgressBar.jsx";
import "../styles/goals.css";

export default function Goals() {
  const [caloriesGoal, setCaloriesGoal] = useState(2000);
  const [proteinGoal, setProteinGoal] = useState(100);
  const [carbsGoal, setCarbsGoal] = useState(250);
  const [fatGoal, setFatGoal] = useState(70);

  const [calories, setCalories] = useState(0); // logged calories
  const [protein, setProtein] = useState(0);
  const [carbs, setCarbs] = useState(0);
  const [fat, setFat] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Goals saved!");
    // optionally: save to localStorage or backend
  };

  return (
    <div className="goals-page">
      <h2>Set Your Daily Calorie & Macro Goals</h2>

      <form onSubmit={handleSubmit} className="goals-form">
        <input type="number" value={caloriesGoal} onChange={e => setCaloriesGoal(Number(e.target.value))} placeholder="Calories" required/>
        <input type="number" value={proteinGoal} onChange={e => setProteinGoal(Number(e.target.value))} placeholder="Protein (g)" required/>
        <input type="number" value={carbsGoal} onChange={e => setCarbsGoal(Number(e.target.value))} placeholder="Carbs (g)" required/>
        <input type="number" value={fatGoal} onChange={e => setFatGoal(Number(e.target.value))} placeholder="Fat (g)" required/>
        <button type="submit">Save Goals</button>
      </form>

      <h3>Progress Dashboard</h3>
      <ProgressBar label="Calories" value={calories} goal={caloriesGoal} color="#3cb371" />
      <ProgressBar label="Protein" value={protein} goal={proteinGoal} color="#f4a261" />
      <ProgressBar label="Carbs" value={carbs} goal={carbsGoal} color="#2a9d8f" />
      <ProgressBar label="Fat" value={fat} goal={fatGoal} color="#e76f51" />

      {/* Later: integrate with logged meals to update values dynamically */}
    </div>
  );
}
