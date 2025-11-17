import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";
import AdminPanel from "../pages/AdminPanel.jsx";

// Public pages
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register";
import NoAccess from "../pages/NoAccess";
import NotFound from "./NotFound.jsx";

// Protected pages
import Dashboard from "../pages/Dashboard";

// Patients
import AddPatient from "../pages/Patients/AddPatient.jsx";
import ListPatients from "../pages/Patients/ListPatients.jsx";
import ViewPatient from "../pages/Patients/ViewPatient.jsx";

// Appointments
import AppointmentList from "../pages/Appointments/AppointmentList.jsx";
import BookAppointment from "../pages/Appointments/BookAppointment.jsx";
import Calendar from "../pages/Appointments/Calendar.jsx";

// History
import AddHistory from "../pages/History/AddHistory.jsx";
import ListHistory from "../pages/History/ListHistory.jsx";
import ViewHistory from "../pages/History/ViewHistory.jsx";

// Guards
import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminRoute from "./AdminRoute.jsx";
import DoctorRoute from "./DoctorRoute.jsx";

// Layout wrapped Protected Route
const ProtectedLayout = ({ children }) => (
  <ProtectedRoute>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

const AdminLayout = ({ children }) => (
  <AdminRoute>
    <Layout>{children}</Layout>
  </AdminRoute>
);

const DoctorLayout = ({ children }) => (
  <DoctorRoute>
    <Layout>{children}</Layout>
  </DoctorRoute>
);

// -------------------------------------------------------
// Final Clean Routes
// -------------------------------------------------------
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/no-access" element={<NoAccess />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedLayout>
            <Dashboard />
          </ProtectedLayout>
        }
      />

      {/* Patients */}
      <Route
        path="/patients"
        element={
          <ProtectedLayout>
            <ListPatients />
          </ProtectedLayout>
        }
      />

      <Route
        path="/patients/add"
        element={
          <ProtectedLayout>
            <AddPatient />
          </ProtectedLayout>
        }
      />

      <Route
        path="/patients/view/:id"
        element={
          <ProtectedLayout>
            <ViewPatient />
          </ProtectedLayout>
        }
      />

      {/* Appointments */}
      <Route
        path="/appointments"
        element={
          <ProtectedLayout>
            <AppointmentList />
          </ProtectedLayout>
        }
      />

      <Route
        path="/appointments/book"
        element={
          <ProtectedLayout>
            <BookAppointment />
          </ProtectedLayout>
        }
      />

      <Route
        path="/appointments/calendar"
        element={
          <ProtectedLayout>
            <Calendar />
          </ProtectedLayout>
        }
      />

      {/* Medical History */}
      <Route
        path="/history"
        element={
          <ProtectedLayout>
            <ListHistory />
          </ProtectedLayout>
        }
      />

      <Route
        path="/history/add"
        element={
          <ProtectedLayout>
            <AddHistory />
          </ProtectedLayout>
        }
      />

      <Route
        path="/history/view/:id"
        element={
          <ProtectedLayout>
            <ViewHistory />
          </ProtectedLayout>
        }
      />

      {/* Admin-only */}
      <Route
        path="/admin/panel"
        element={
          <AdminLayout>
            <AdminPanel />
          </AdminLayout>
        }
      />

      {/* Doctor-only */}
      <Route
        path="/doctor/home"
        element={
          <DoctorLayout>
            <div className="p-6">Doctor Dashboard Coming Soon</div>
          </DoctorLayout>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
