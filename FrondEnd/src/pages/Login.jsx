import React, { useState } from "react";
import { login } from "../services/authService.js"; // API functions

export default function Login() {
  const [email, setEmail] = useState("");       // user email
  const [password, setPassword] = useState(""); // user password
  const [error, setError] = useState("");       // error message

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous errors

    try {
      // call backend login API
      const data = await login({ email, password });

      // save JWT token in localStorage
      localStorage.setItem("token", data.token);

      // ✅ redirect to profile with full page refresh
      window.location.href = "/profile";
    } catch (err) {
      // show error message
      setError(err.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="auth-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
