// src/App.jsx
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function App() {
  // user = the logged-in user, or null if nobody is logged in
  const [user, setUser] = useState(null);
  // loading = true while Firebase checks if someone is already logged in
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase tells us whenever the user logs in or out
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // stop listening when the app closes
    return unsubscribe;
  }, []);

  if (loading) return <p>Loading...</p>;

  // logged in -> show dashboard, otherwise show the login page
  return user ? <Dashboard user={user} /> : <Login />;
}