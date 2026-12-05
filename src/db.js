// src/db.js
import {
  doc,
  getDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// getToday: returns today's date like "2026-12-04"
export function getToday() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// getDailyGoal: reads the user's daily goal from Firestore
export async function getDailyGoal(uid) {
  const snap = await getDoc(doc(db, "users", uid));

  if (snap.exists()) {
    return snap.data().dailyGoal;
  }

  return 2000;
}

// updateDailyGoal: saves a new daily goal in Firestore
export async function updateDailyGoal(uid, newGoal) {
  await updateDoc(doc(db, "users", uid), {
    dailyGoal: newGoal,
  });
}

// addDrink: saves one drink in users/uid/logs
export async function addDrink(uid, amount, type) {
  await addDoc(collection(db, "users", uid, "logs"), {
    amount: amount, // how many ml
    type: type, // water, tea, juice...
    date: getToday(), // today's date
    createdAt: serverTimestamp(), // time saved by Firebase
  });
}

// getTodayDrinks: reads all drinks of today from users/uid/logs
export async function getTodayDrinks(uid) {
  // 1. ask Firestore only for the drinks where date = today
  const q = query(
    collection(db, "users", uid, "logs"),
    where("date", "==", getToday())
  );
  const snapshot = await getDocs(q);

  // 2. turn each document into a simple object (keep its id for later)
  const drinks = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

  // 3. newest drink first
  drinks.sort(
    (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
  );

  return drinks;
}

// updateDrink: changes the amount and type of one drink
export async function updateDrink(uid, drinkId, amount, type) {
  // find the drink by its id and change only these two fields
  await updateDoc(doc(db, "users", uid, "logs", drinkId), {
    amount: amount,
    type: type,
  });
}

// deleteDrink: removes one drink from users/uid/logs
export async function deleteDrink(uid, drinkId) {
  // find the drink by its id and delete it
  await deleteDoc(doc(db, "users", uid, "logs", drinkId));
}