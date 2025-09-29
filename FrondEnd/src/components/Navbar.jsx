import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const token = localStorage.getItem("token"); // check if user logged in

  return (
    <nav className="navbar">
      <div className="navbar-logo">MealMaster</div>
      <div className="navbar-links">
        {/* If user is NOT logged in */}
        {!token && (
          <>
            <NavLink 
              to="/signup" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Sign Up
            </NavLink>
            <NavLink 
              to="/login" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Login
            </NavLink>
          </>
        )}

        {/* If user IS logged in */}
        {token && (
          <>
            <NavLink 
              to="/profile" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/profile/setup" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Setup
            </NavLink>
            <NavLink 
              to="/planner" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Meal Planner
            </NavLink>
            <NavLink 
              to="/goals" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Goals
            </NavLink>
            <NavLink 
              to="/nutrition" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Nutrition
            </NavLink>
            <button
              style={{ marginLeft: "20px" }}
              onClick={() => {
                localStorage.removeItem("token"); // remove JWT
                window.location.href = "/login";   // redirect to login
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
