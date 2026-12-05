// src/Login.jsx
import { useState } from "react";
import { signup, login } from "./auth";

export default function Login() {
  // these remember what the user types
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // runs when the user clicks Sign up
  async function handleSignup() {
    try {
      await signup(email, password);
      setMessage("Account created!");
    } catch (error) {
      setMessage(error.message); // show the error on screen
    }
  }

  // runs when the user clicks Log in
  async function handleLogin() {
    try {
      await login(email, password);
      setMessage("Logged in!");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Water Intake Tracker</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password (min 6 characters)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={handleSignup}>Sign up</button>
      <button onClick={handleLogin}>Log in</button>

      <p>{message}</p>
    </div>
  );
}