import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { auth, db } from "./firebase";

// ---------------------------
// REGISTER USER
// ---------------------------
export const registerUser = async (email, password, name, role) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const uid = res.user.uid;

  await setDoc(doc(db, "users", uid), {
    name,
    email,
    role, // admin | doctor | patient
    createdAt: new Date(),
  });

  return uid;
};

// ---------------------------
// LOGIN USER
// ---------------------------
export const loginUser = async (email, password) => {
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user.uid;
};

// ---------------------------
// GET USER ROLE
// ---------------------------
export const fetchUserRole = async (uid) => {
  const snap = await getDoc(doc(db, "users", uid));

  if (!snap.exists()) throw new Error("User role not found");

  return snap.data().role;
};
