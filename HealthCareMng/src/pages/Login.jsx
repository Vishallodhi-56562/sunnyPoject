// src/pages/Login.jsx
import React, { useContext, useState } from "react";
import Card from "../components/common/Card";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";

import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { setUser, setRole } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const loginHandler = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!form.email || !form.password) {
      setMsg("Email & password required.");
      return;
    }

    try {
      setLoading(true);

      // Login using Firebase Auth
      const userCred = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const uid = userCred.user.uid;

      // Fetch Firestore user document
      const userDoc = await getDoc(doc(db, "users", uid));

      if (!userDoc.exists()) {
        setMsg("User record not found.");
        return;
      }

      const data = userDoc.data();


      // Redirect based on role
      if (data.role === "admin") nav("/admin/panel");
      else if (data.role === "doctor") nav("/doctor/home");
      else nav("/dashboard");

    } catch (err) {
      console.error("LOGIN ERROR:",err);
      setMsg("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Login</h2>

          <form onSubmit={loginHandler}>
            <Input name="email" label="Email" value={form.email} onChange={handleChange} />
            <Input name="password" type="password" label="Password" value={form.password} onChange={handleChange} />

            {msg && <p className="text-blue-600 mb-3">{msg}</p>}

            <Button type="submit" variant="primary" className="w-full">
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="mt-4 text-sm">
            No account?{" "}
            <Link to="/register" className="text-primary">Register</Link>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Login;
