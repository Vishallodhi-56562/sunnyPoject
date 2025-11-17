import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCCa9h5j5YF__gWmo1ZgoU_L47ZK_PPKLo",
  authDomain: "healthcaremng-81ca5.firebaseapp.com",
  projectId: "healthcaremng-81ca5",
  storageBucket: "healthcaremng-81ca5.firebasestorage.app",
  messagingSenderId: "788877153784",
  appId: "1:788877153784:web:5709459718e99e00a4720d",
  measurementId: "G-T6F55ZTHPW"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);