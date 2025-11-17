// src/pages/About.jsx
import React from "react";
import Card from "../components/common/Card";

const About = () => {
  return (
    <div className="min-h-[75vh] p-6 flex justify-center">
      <div className="max-w-4xl w-full animate-fade-in space-y-10">
        
        {/* Hero Section */}
        <Card padding="p-10">
          <h1 className="text-4xl font-extrabold text-blue-600 text-center mb-4">
            About HealthCareMng
          </h1>

          <p className="text-gray-700 text-center text-lg leading-relaxed">
            HealthCareMng is a modern healthcare management system designed to 
            streamline patient management, appointments, and medical records —
            built with efficiency, accuracy, and simplicity in mind.
          </p>
        </Card>

        {/* Mission */}
        <Card padding="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            Our goal is to empower clinics, hospitals, and medical professionals with 
            a clean, fast, and accessible digital platform.  
            We focus on reducing paperwork, improving workflow, and ensuring 
            better patient care through organized, accurate data management.
          </p>
        </Card>

        {/* Key Features */}
        <Card padding="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Key Features</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
            <div className="p-4 rounded-lg bg-gray-50 shadow-sm">
              <p className="text-3xl mb-2">🧑‍⚕️</p>
              <p className="font-semibold">Doctor Management</p>
              <p className="text-sm mt-1">
                Easily manage doctor roles, schedules, and access levels.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-gray-50 shadow-sm">
              <p className="text-3xl mb-2">🧑‍🤝‍🧑</p>
              <p className="font-semibold">Patient Records</p>
              <p className="text-sm mt-1">
                Securely store and access patient details and medical history.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-gray-50 shadow-sm">
              <p className="text-3xl mb-2">📅</p>
              <p className="font-semibold">Appointments</p>
              <p className="text-sm mt-1">
                Schedule and track appointments with ease.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-gray-50 shadow-sm">
              <p className="text-3xl mb-2">📄</p>
              <p className="font-semibold">Medical History</p>
              <p className="text-sm mt-1">
                Keep detailed, well-structured health records for each patient.
              </p>
            </div>
          </div>
        </Card>

        {/* Why Choose Us */}
        <Card padding="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Us?</h2>

          <ul className="space-y-3 text-gray-700">
            <li>✔ Clean and modern UI for efficient workflow</li>
            <li>✔ Built with performance-first architecture</li>
            <li>✔ Secure and scalable structure</li>
            <li>✔ Ideal for clinics, hospitals, and health centers</li>
            <li>✔ Easy to extend, integrate, and customize</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default About;
