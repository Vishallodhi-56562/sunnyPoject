import { db } from "./firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

export const addAppointment = async (data) => {
  return await addDoc(collection(db, "appointments"), {
    ...data,
    createdAt: Date.now(),
  });
};

export const fetchAppointments = async () => {
  const snap = await getDocs(collection(db, "appointments"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const deleteAppointment = async (id) => {
  return await deleteDoc(doc(db, "appointments", id));
};
