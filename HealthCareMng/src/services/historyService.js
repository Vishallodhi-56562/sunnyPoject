import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "./firebase";

const historyRef = collection(db, "history");

// ---------------------------
// ADD HISTORY
// ---------------------------
export const addHistory = async (data) => {
  await addDoc(historyRef, {
    ...data,
    createdAt: new Date(),
  });
};

// ---------------------------
// GET HISTORY FOR A PATIENT
// ---------------------------
export const getHistory = async (patientId) => {
  const q = query(historyRef, where("patientId", "==", patientId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
