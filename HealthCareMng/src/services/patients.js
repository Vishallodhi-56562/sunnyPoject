import { db } from "./firebase";
import { collection, addDoc, getDocs, getDoc, doc, deleteDoc } from "firebase/firestore";

// Add new patient
export const addPatient = async (data) => {
  return await addDoc(collection(db, "patients"), {
    ...data,
    createdAt: Date.now(),
  });
};

// Get all patients
export const fetchPatients = async () => {
  const snap = await getDocs(collection(db, "patients"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// Get one patient
export const fetchPatient = async (id) => {
  const ref = doc(db, "patients", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

// Delete patient
export const deletePatient = async (id) => {
  return await deleteDoc(doc(db, "patients", id));
};
