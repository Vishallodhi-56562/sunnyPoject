import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const apptRef = collection(db, "appointments");

// ---------------------------
// ADD APPOINTMENT
// ---------------------------
export const addAppointment = async (data) => {
  await addDoc(apptRef, {
    ...data,
    createdAt: new Date(),
  });
};

// ---------------------------
// GET ALL APPOINTMENTS
// ---------------------------
export const getAppointments = async () => {
  const snap = await getDocs(apptRef);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ---------------------------
// GET APPOINTMENTS FOR PATIENT
// ---------------------------
export const getAppointmentsForPatient = async (patientId) => {
  const q = query(apptRef, where("patientId", "==", patientId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ---------------------------
// DELETE APPOINTMENT
// ---------------------------
export const deleteAppointment = async (id) => {
  await deleteDoc(doc(db, "appointments", id));
};
