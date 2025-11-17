import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "./firebase";

const patientsRef = collection(db, "patients");

// ---------------------------
// ADD PATIENT
// ---------------------------
export const addPatient = async (data) => {
  await addDoc(patientsRef, {
    ...data,
    createdAt: new Date(),
  });
};

// ---------------------------
// GET ALL PATIENTS
// ---------------------------
export const getPatients = async () => {
  const snap = await getDocs(patientsRef);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ---------------------------
// GET SINGLE PATIENT
// ---------------------------
export const getPatient = async (id) => {
  const snap = await getDoc(doc(db, "patients", id));
  if (!snap.exists()) throw new Error("Patient not found");
  return { id, ...snap.data() };
};

// ---------------------------
// UPDATE PATIENT
// ---------------------------
export const updatePatient = async (id, updates) => {
  await updateDoc(doc(db, "patients", id), updates);
};

// ---------------------------
// DELETE PATIENT
// ---------------------------
export const deletePatient = async (id) => {
  await deleteDoc(doc(db, "patients", id));
};
