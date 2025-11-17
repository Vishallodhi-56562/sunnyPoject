// src/pages/Home.jsx
import React from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl animate-fade-in">
        <Card padding="p-10">
          {/* Hero Title */}
          <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-4">
            HealthCareMng
          </h1>

          {/* Subtitle */}
          <p className="text-center text-gray-700 text-lg mb-8">
            A modern and efficient system to manage patients, appointments, and medical records —
            all in one place.
          </p>

          {/* Feature Icons */}
          <div className="flex justify-center gap-6 text-gray-600 mb-10">
            <div className="text-center">
              <div className="text-3xl">👨‍⚕️</div>
              <p className="text-sm mt-1">Doctors</p>
            </div>

            <div className="text-center">
              <div className="text-3xl">🧑‍🤝‍🧑</div>
              <p className="text-sm mt-1">Patients</p>
            </div>

            <div className="text-center">
              <div className="text-3xl">📅</div>
              <p className="text-sm mt-1">Appointments</p>
            </div>

            <div className="text-center">
              <div className="text-3xl">📄</div>
              <p className="text-sm mt-1">History</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-5">
            <Link to="/login">
              <Button variant="primary" className="px-8 py-3 text-lg">
                Login
              </Button>
            </Link>

            <Link to="/register">
              <Button variant="secondary" className="px-8 py-3 text-lg">
                Register
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Home;
