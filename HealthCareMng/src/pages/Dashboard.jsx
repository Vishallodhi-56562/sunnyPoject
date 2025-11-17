// src/pages/Dashboard.jsx
import React from "react";
import Card from "../components/common/Card";
import Loader from "../components/common/Loader";

const Dashboard = () => {
  const stats = [
    {
      label: "Total Patients",
      value: 132,
      color: "bg-blue-600",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor">
          <path
            strokeWidth="2"
            d="M5.121 17.804A7 7 0 1117 10v1a4 4 0 11-8 0v-1"
          />
        </svg>
      ),
    },
    {
      label: "Appointments Today",
      value: 24,
      color: "bg-green-600",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor">
          <path
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10m-11 8h10a2 2 0 002-2V7H5v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      label: "Active Doctors",
      value: 8,
      color: "bg-purple-600",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor">
          <path strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
        </svg>
      ),
    },
    {
      label: "Medical Records",
      value: 516,
      color: "bg-red-600",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor">
          <path strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
    },
  ];

  const loading = false;

  if (loading) return <Loader />;

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center ${s.color}`}
            >
              {s.icon}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-4">{s.value}</h2>
            <p className="text-gray-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Recent Activity
        </h2>
        <ul className="space-y-3 text-gray-700">
          <li>✔ New patient registered: Rahul Sharma</li>
          <li>✔ Appointment booked for Dr. Mehta at 4:00 PM</li>
          <li>✔ Medical record updated for Patient #102</li>
          <li>✔ 2 new reports uploaded</li>
        </ul>
      </Card>

      {/* Notice Board */}
      <Card>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Notice Board
        </h2>
        <ul className="space-y-2 text-gray-700 leading-relaxed">
          <li>● OPD timings updated for Monday–Friday</li>
          <li>● New ultrasound machine installed in Radiology</li>
          <li>● Staff meeting scheduled on 18th December</li>
        </ul>
      </Card>
    </div>
  );
};

export default Dashboard;
