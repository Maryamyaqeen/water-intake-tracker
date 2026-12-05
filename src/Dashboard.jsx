// src/Dashboard.jsx
// src/Dashboard.jsx
import { useState, useEffect } from "react";
import { logout } from "./auth";
import {
  getDailyGoal,
  updateDailyGoal,
  addDrink,
  getTodayDrinks,
  updateDrink,
  deleteDrink,
} from "./db";

export default function Dashboard({ user }) {
  // goal = the saved daily goal in ml
  const [goal, setGoal] = useState(0);
  // newGoal = what the user types in the goal box
  const [newGoal, setNewGoal] = useState("");
  // amount and type = the drink the user wants to add
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("water");
  // drinks = today's drinks loaded from Firestore
  const [drinks, setDrinks] = useState([]);
  // editingId = the id of the drink being edited (null = none)
  const [editingId, setEditingId] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [editType, setEditType] = useState("water");
  // message = text shown after an action
  const [message, setMessage] = useState("");

  // loadDrinks: reads today's drinks and saves them in the state
  async function loadDrinks() {
    const list = await getTodayDrinks(user.uid);
    setDrinks(list);
  }

  // runs once when the dashboard opens
  useEffect(() => {
    async function loadData() {
      const savedGoal = await getDailyGoal(user.uid);
      setGoal(savedGoal);
      const list = await getTodayDrinks(user.uid);
      setDrinks(list);
    }
    loadData();
  }, [user.uid]);

  // total = all of today's drinks added together
  const total = drinks.reduce((sum, drink) => sum + drink.amount, 0);

  // percent = how much of the goal is done (never more than 100)
  const percent = goal > 0 ? Math.min(100, Math.round((total / goal) * 100)) : 0;

  // runs when the user clicks Save goal
  async function handleSaveGoal() {
    const number = Number(newGoal);

    if (!number || number <= 0) {
      setMessage("Please enter a goal greater than 0");
      return;
    }

    try {
      await updateDailyGoal(user.uid, number);
      setGoal(number);
      setNewGoal("");
      setMessage("Goal updated!");
    } catch (error) {
      setMessage(error.message);
    }
  }

  // runs when the user clicks Add drink
  async function handleAddDrink() {
    const number = Number(amount);

    if (!number || number <= 0) {
      setMessage("Please enter an amount greater than 0");
      return;
    }

    try {
      await addDrink(user.uid, number, type); // save in Firestore
      setAmount("");
      setMessage("Drink added!");
      await loadDrinks(); // read the list again so the new drink shows
    } catch (error) {
      setMessage(error.message);
    }
  }

  // runs when the user clicks Edit next to a drink
  function startEdit(drink) {
    setEditingId(drink.id); // remember which drink we are editing
    setEditAmount(String(drink.amount)); // fill the box with its amount
    setEditType(drink.type); // fill the menu with its type
  }

  // runs when the user clicks Save next to the edited drink
  async function handleUpdateDrink() {
    const number = Number(editAmount);

    if (!number || number <= 0) {
      setMessage("Please enter an amount greater than 0");
      return;
    }

    try {
      await updateDrink(user.uid, editingId, number, editType); // save in Firestore
      setEditingId(null); // close the edit boxes
      setMessage("Drink updated!");
      await loadDrinks(); // read the list again
    } catch (error) {
      setMessage(error.message);
    }
  }

  // runs when the user clicks Delete next to a drink
  async function handleDelete(drinkId) {
    // ask the user to confirm first
    if (!window.confirm("Delete this drink?")) return;

    try {
      await deleteDrink(user.uid, drinkId); // remove from Firestore
      setMessage("Drink deleted!");
      await loadDrinks(); // read the list again
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Water Intake Tracker</h1>
      <p>Welcome, {user.email}</p>

      <h2>Daily goal: {goal} ml</h2>

      {/* progress bar: the green part grows with the percent */}
      <div
        style={{
          width: "300px",
          height: "24px",
          background: "#444",
          borderRadius: "12px",
          overflow: "hidden",
          margin: "10px auto",
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            background: percent >= 100 ? "#22c55e" : "#38bdf8",
            transition: "width 0.4s",
          }}
        ></div>
      </div>
      <p>
        {total} / {goal} ml ({percent}%)
      </p>
      {percent >= 100 && <p>Goal reached! Great job!</p>}

      <input
        type="number"
        placeholder="New goal in ml"
        value={newGoal}
        onChange={(e) => setNewGoal(e.target.value)}
      />
      <button onClick={handleSaveGoal}>Save goal</button>

      <h3>Add a drink</h3>
      <input
        type="number"
        placeholder="Amount in ml"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="water">Water</option>
        <option value="tea">Tea</option>
        <option value="juice">Juice</option>
        <option value="milk">Milk</option>
      </select>
      <button onClick={handleAddDrink}>Add drink</button>

      <p>{message}</p>

      <h3>Today's drinks</h3>
      <p>Total today: {total} ml</p>
      {drinks.length === 0 && <p>No drinks yet today.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {drinks.map((drink) => (
          <li key={drink.id}>
            {editingId === drink.id ? (
              // this drink is being edited: show boxes + Save + Cancel
              <>
                <input
                  type="number"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                />
                <select
                  value={editType}
                  onChange={(e) => setEditType(e.target.value)}
                >
                  <option value="water">Water</option>
                  <option value="tea">Tea</option>
                  <option value="juice">Juice</option>
                  <option value="milk">Milk</option>
                </select>
                <button onClick={handleUpdateDrink}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              // normal view: text + Edit + Delete
              <>
                {drink.amount} ml - {drink.type}{" "}
                <button onClick={() => startEdit(drink)}>Edit</button>
                <button onClick={() => handleDelete(drink.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>

      <button onClick={logout}>Log out</button>
    </div>
  );
}