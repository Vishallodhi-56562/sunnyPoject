import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import Error from "../../components/common/Error";
import { fetchHistoryById } from "../../services/history";

const ViewHistory = () => {
  const { id } = useParams();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await fetchHistoryById(id);
      setRecord(data);
      setLoading(false);
    })();
  }, [id]);

  if (loading) return <Loader />;
  if (!record) return <Error message="History record not found." />;

  return (
    <Card className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Medical History Details</h1>

      <p><strong>Patient ID:</strong> {record.patientId}</p>
      <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
      <p><strong>Tests:</strong> {record.tests || "—"}</p>
      <p><strong>Medicines:</strong> {record.medicines || "—"}</p>
      <p><strong>Date:</strong> {record.date}</p>
      <p><strong>Notes:</strong></p>
      <p className="text-gray-700 mt-1 whitespace-pre-line">{record.notes}</p>
    </Card>
  );
};

export default ViewHistory;
