import React, { useEffect, useState } from "react";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import Error from "../../components/common/Error";
import { Link } from "react-router-dom";
import { fetchPatients, deletePatient } from "../../services/patients";

const ListPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchPatients();
    setPatients(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Patients List</h1>

      <div className="grid gap-4">
        {patients.map((p) => (
          <Card key={p.id} className="p-4 flex justify-between items-center">
            <div>
              <p><strong>Name:</strong> {p.name}</p>
              <p><strong>Age:</strong> {p.age}</p>
              <p><strong>Gender:</strong> {p.gender}</p>
            </div>

            <div className="flex gap-3">
              <Link to={`/patients/view/${p.id}`} className="text-blue-600">View →</Link>
              <button
                onClick={() => { deletePatient(p.id); loadData(); }}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ListPatients;
