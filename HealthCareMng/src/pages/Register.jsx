// src/pages/Register.jsx
import React, { useState } from "react";
import Card from "../components/common/Card";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";

import { auth, db } from "../services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();

    setMsg("");

    if (!form.name || !form.email || !form.password) {
      setMsg("All fields are required.");
      return;
    }

    try {
      setLoading(true);

      // 1️⃣ Create Firebase Authentication user
      const userCred = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const uid = userCred.user.uid;

      // 2️⃣ Create Firestore user document
      await setDoc(doc(db, "users", uid), {
        uid,
        name: form.name,
        email: form.email,
        role: "patient", // default role
        createdAt: serverTimestamp(),
      });

      setMsg("Registration successful! Redirecting...");

      setTimeout(() => nav("/login"), 1500);
    } catch (err) {
      console.error(err);

      if (err.code === "auth/email-already-in-use") {
        setMsg("This email is already registered.");
      } else if (err.code === "auth/weak-password") {
        setMsg("Password must be at least 6 characters.");
      } else {
        setMsg("Registration failed. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create Account</h1>

      <form onSubmit={submitHandler}>
        <Input
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        {msg && <p className="text-blue-600 mb-3">{msg}</p>}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Register"}
        </Button>
      </form>

      <p className="text-gray-600 text-center mt-4">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 underline">
          Login
        </Link>
      </p>
    </Card>
  );
};

export default Register;
