import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../components/common/Loader";
import Error from "../../components/common/Error";
import Card from "../../components/common/Card";
import { fetchPatient } from "../../services/patients";

const ViewPatient = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await fetchPatient(id);
      setPatient(data);
      setLoading(false);
    })();
  }, [id]);

  if (loading) return <Loader />;
  if (!patient) return <Error message="Patient not found." />;

  return (
    <Card className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Patient Details</h1>
      <p><strong>Name:</strong> {patient.name}</p>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Contact:</strong> {patient.contact}</p>
      <p><strong>Address:</strong> {patient.address}</p>
      <p><strong>Disease:</strong> {patient.disease}</p>
    </Card>
  );
};

export default ViewPatient;
