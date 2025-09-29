import React from "react";
import "../styles/goals.css";

export default function ProgressBar({ label, value, goal, color }) {
  const percentage = Math.min((value / goal) * 100, 100);

  return (
    <div className="progress-bar-container">
      <div className="progress-label">{label}: {value}/{goal}</div>
      <div className="progress-bar-bg">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
}
