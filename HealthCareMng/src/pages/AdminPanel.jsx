// src/pages/AdminPanel.jsx
import React, { useEffect, useState } from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import { db } from "../services/firebase";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

/**
 * AdminPanel (Full)
 * - Shows Users, Patients, Appointments
 * - Live updates via onSnapshot
 * - Change role for users
 * - Delete documents (Firestore)
 *
 * NOTE: Deleting a Firestore `users/{uid}` doc does NOT delete the Firebase Auth user.
 * To remove the Auth user you must call a server-side Admin SDK endpoint (Cloud Function)
 * which deletes the auth account by UID. See comments below.
 */

const SectionHeader = ({ title, actions }) => (
  <div className="flex items-center justify-between mb-4">
    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    <div className="flex gap-2">{actions}</div>
  </div>
);

const StatCard = ({ label, value, accent }) => (
  <div className="p-5 rounded-xl bg-white shadow-sm hover:shadow-md transition">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${accent}`}>
        <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="1.5" d="M12 8v4l3 3" />
        </svg>
      </div>
      <div>
        <div className="text-2xl font-semibold text-gray-900">{value}</div>
        <div className="text-sm text-gray-600 mt-1">{label}</div>
      </div>
    </div>
  </div>
);

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load Users
  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setUsers(list);
      },
      (err) => {
        console.error("Users snapshot error:", err);
      }
    );

    return () => unsub();
  }, []);

  // Load Patients
  useEffect(() => {
    const q = query(collection(db, "patients"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setPatients(list);
      },
      (err) => {
        console.error("Patients snapshot error:", err);
      }
    );

    return () => unsub();
  }, []);

  // Load Appointments
  useEffect(() => {
    const q = query(collection(db, "appointments"), orderBy("date", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setAppointments(list);
      },
      (err) => {
        console.error("Appointments snapshot error:", err);
      }
    );

    return () => unsub();
  }, []);

  // Build a simple activity feed from latest few changes (client-side)
  useEffect(() => {
    // Recent activity examples (you can expand this to a logs collection later)
    const items = [];

    if (users.length) items.push(`Users: ${users.length} total`);
    if (patients.length) items.push(`Patients: ${patients.length} total`);
    if (appointments.length) items.push(`Appointments: ${appointments.length} total`);
    setActivity(items.slice(0, 8));
    setLoading(false);
  }, [users, patients, appointments]);

  // --- CRUD Actions ---

  const updateUserRole = async (uid, role) => {
    try {
      await updateDoc(doc(db, "users", uid), { role });
    } catch (err) {
      console.error("updateUserRole:", err);
      alert("Failed to update role.");
    }
  };

  const deleteUserDoc = async (uid) => {
    const ok = window.confirm("Delete this user document from Firestore? This will NOT delete the Firebase Auth account.");
    if (!ok) return;

    try {
      await deleteDoc(doc(db, "users", uid));
      // If you want to delete the actual Auth user, create a server-side function:
      // call your Cloud Function here passing uid -> then delete auth user using Admin SDK.
      // e.g. fetch('/.netlify/functions/deleteUser', { method: 'POST', body: JSON.stringify({ uid })})
    } catch (err) {
      console.error("deleteUserDoc:", err);
      alert("Failed to delete user.");
    }
  };

  const deletePatient = async (id) => {
    const ok = window.confirm("Delete patient record?");
    if (!ok) return;

    try {
      await deleteDoc(doc(db, "patients", id));
    } catch (err) {
      console.error("deletePatient:", err);
      alert("Failed to delete patient.");
    }
  };

  const deleteAppointment = async (id) => {
    const ok = window.confirm("Delete appointment?");
    if (!ok) return;

    try {
      await deleteDoc(doc(db, "appointments", id));
    } catch (err) {
      console.error("deleteAppointment:", err);
      alert("Failed to delete appointment.");
    }
  };

  // Render loading state
  if (loading) return <Loader />;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage users, patients, and appointments in real-time.</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="px-4">Settings</Button>
          <Button variant="primary" className="px-4">Backup</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Users" value={users.length} accent="bg-blue-600" />
        <StatCard label="Total Patients" value={patients.length} accent="bg-green-600" />
        <StatCard label="Appointments" value={appointments.length} accent="bg-purple-600" />
        <StatCard label="Recent Activity" value={activity.length} accent="bg-red-600" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Users table (spans 2 cols) */}
        <div className="lg:col-span-2">
          <Card padding="p-6">
            <SectionHeader
              title="Users"
              actions={
                <>
                  <input
                    placeholder="Search users..."
                    className="px-3 py-2 rounded-lg border shadow-sm focus:ring-2 focus:ring-blue-200"
                    onChange={(e) => {
                      const q = e.target.value.toLowerCase();
                      // local search: filter UI only
                      // We'll keep server snapshot intact and filter via state client-side
                      const filtered = q
                        ? users.filter((u) => (u.name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q))
                        : null;
                      if (filtered) setUsers(filtered);
                      else {
                        // reload snapshot by forcing a refetch is complex; simplest is to reload the page to restore.
                        // For production, maintain originalUsers state.
                        window.location.reload();
                      }
                    }}
                  />
                  <Button variant="primary">Add User</Button>
                </>
              }
            />

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-sm text-gray-600 border-b">
                    <th className="py-2">Name</th>
                    <th className="py-2">Email</th>
                    <th className="py-2">Role</th>
                    <th className="py-2">Joined</th>
                    <th className="py-2 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b hover:bg-gray-50">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                            {(u.name || "U").split(" ").map(n => n[0]).slice(0,2).join("")}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{u.name || "—"}</div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 text-sm text-gray-700">{u.email}</td>

                      <td className="py-3">
                        <select
                          className="px-2 py-1 border rounded"
                          value={u.role || "patient"}
                          onChange={(e) => updateUserRole(u.id, e.target.value)}
                        >
                          <option value="patient">Patient</option>
                          <option value="doctor">Doctor</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td className="py-3 text-sm text-gray-700">
                        {u.createdAt && u.createdAt.toDate
                          ? u.createdAt.toDate().toLocaleString()
                          : u.createdAt?.seconds
                          ? new Date(u.createdAt.seconds * 1000).toLocaleString()
                          : "—"}
                      </td>

                      <td className="py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Button variant="outline" className="px-3 py-1 text-sm" onClick={() => alert("Edit user UI not implemented")}>Edit</Button>
                          <Button variant="danger" className="px-3 py-1 text-sm" onClick={() => deleteUserDoc(u.id)}>Delete</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {users.length === 0 && <div className="py-6 text-center text-gray-500">No users found.</div>}
            </div>
          </Card>

          {/* Patients table */}
          <Card padding="p-6" className="mt-6">
            <SectionHeader title="Patients" actions={<Button variant="primary">Add Patient</Button>} />

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-sm text-gray-600 border-b">
                    <th className="py-2">Name</th>
                    <th className="py-2">Age / Gender</th>
                    <th className="py-2">Contact</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {patients.map((p) => (
                    <tr key={p.id} className="border-b hover:bg-gray-50">
                      <td className="py-3">{p.name}</td>
                      <td className="py-3 text-sm">{p.age} / {p.gender}</td>
                      <td className="py-3 text-sm">{p.contact}</td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <Button variant="outline" className="px-3 py-1 text-sm">View</Button>
                          <Button variant="danger" className="px-3 py-1 text-sm" onClick={() => deletePatient(p.id)}>Delete</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {patients.length === 0 && <div className="py-6 text-center text-gray-500">No patients found.</div>}
            </div>
          </Card>
        </div>

        {/* Right column: Quick actions + Activity */}
        <div>
          <Card padding="p-6" className="mb-4">
            <SectionHeader title="Quick Actions" />
            <div className="flex flex-col gap-3">
              <Button variant="primary" className="w-full">Create Doctor Account</Button>
              <Button variant="secondary" className="w-full">Export Patients CSV</Button>
              <Button variant="outline" className="w-full">System Settings</Button>
            </div>
          </Card>

          <Card padding="p-6">
            <SectionHeader title="Upcoming Appointments" />
            <div className="space-y-3 text-gray-700">
              {appointments.slice(0, 6).map((a) => (
                <div key={a.id} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{a.patient}</div>
                    <div className="text-sm text-gray-500">{a.date} {a.time}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => alert("View appointment not implemented")}>View</Button>
                    <Button variant="danger" className="px-3 py-1 text-sm" onClick={() => deleteAppointment(a.id)}>Delete</Button>
                  </div>
                </div>
              ))}

              {appointments.length === 0 && <div className="py-4 text-gray-500">No upcoming appointments.</div>}
            </div>
          </Card>

          <Card padding="p-6" className="mt-4">
            <SectionHeader title="Recent Activity" />
            <ul className="space-y-3 text-gray-700">
              {activity.length ? activity.map((a, i) => (
                <li key={i} className="text-sm flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded mt-2" />
                  <div>{a}</div>
                </li>
              )) : <li className="text-sm text-gray-500">No activity yet.</li>}
            </ul>
          </Card>
        </div>
      </div>

      <div className="text-right text-sm text-gray-500">
        Last updated: {new Date().toLocaleString()}
      </div>
    </div>
  );
};

export default AdminPanel;
