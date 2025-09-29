import React from 'react';
import '../styles/mealplanner.css';

export default function MealSlot({ meal, onRemove }) {
  return (
    <div className="meal-slot">
      {meal ? (
        <>
          <strong>{meal.name}</strong>
          <button className="btn btn-secondary" onClick={() => onRemove(meal)}>Remove</button>
        </>
      ) : (
        <span>Empty</span>
      )}
    </div>
  );
}
