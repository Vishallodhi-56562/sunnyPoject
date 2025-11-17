import React, { useEffect, useState } from "react";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import { Link } from "react-router-dom";
import { fetchHistory, deleteHistory } from "../../services/history";

const ListHistory = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchHistory();
    setRecords(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Medical History</h1>

      <div className="grid gap-4">
        {records.map((r) => (
          <Card key={r.id} className="p-4 flex justify-between">
            <div>
              <p><strong>Patient ID:</strong> {r.patientId}</p>
              <p><strong>Diagnosis:</strong> {r.diagnosis}</p>
              <p><strong>Date:</strong> {r.date}</p>
            </div>

            <div className="flex gap-4">
              <Link
                to={`/history/view/${r.id}`}
                className="text-blue-600"
              >
                View →
              </Link>

              <button
                className="text-red-600"
                onClick={() => {
                  deleteHistory(r.id);
                  loadData();
                }}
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

export default ListHistory;
