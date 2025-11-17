import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

// Add medical history
export const addHistory = async (data) => {
  return await addDoc(collection(db, "history"), {
    ...data,
    createdAt: Date.now(),
  });
};

// Fetch all history
export const fetchHistory = async () => {
  const snap = await getDocs(collection(db, "history"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// Fetch single record
export const fetchHistoryById = async (id) => {
  const ref = doc(db, "history", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

// Delete history
export const deleteHistory = async (id) => {
  return await deleteDoc(doc(db, "history", id));
};
