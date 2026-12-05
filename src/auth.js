// src/auth.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

// signup: makes a new account and saves a default goal for that user
export async function signup(email, password) {
  // 1. create the user in Firebase Authentication
  const result = await createUserWithEmailAndPassword(auth, email, password);

  // 2. get the new user's unique id
  const uid = result.user.uid;

  // 3. save a default daily goal (2000 ml) in Firestore under users/uid
  await setDoc(doc(db, "users", uid), {
    dailyGoal: 2000,
  });

  return result.user;
}

// login: checks the email and password of an existing account
export async function login(email, password) {
  // ask Firebase to sign the user in
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
}

// logout: signs the current user out
export async function logout() {
  // tell Firebase to end the user's session
  await signOut(auth);
}