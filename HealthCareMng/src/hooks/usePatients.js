import { useEffect, useState } from "react";
import {
  getPatients,
  addPatient,
  getPatient,
  updatePatient,
  deletePatient,
} from "../services/patientService";

const usePatients = () => {
  const [patients, setPatients] = useState([]);
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const data = await getPatients();
      setPatients(data);
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatient = async (id) => {
    try {
      setLoading(true);
      const data = await getPatient(id);
      setPatient(data);
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createPatient = async (info) => {
    try {
      await addPatient(info);
      fetchPatients();
    } catch (error) {
      setErr(error.message);
    }
  };

  const editPatient = async (id, updates) => {
    try {
      await updatePatient(id, updates);
      fetchPatients();
    } catch (error) {
      setErr(error.message);
    }
  };

  const removePatient = async (id) => {
    try {
      await deletePatient(id);
      fetchPatients();
    } catch (error) {
      setErr(error.message);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return {
    patients,
    patient,
    loading,
    err,
    fetchPatient,
    createPatient,
    editPatient,
    removePatient,
  };
};

export default usePatients;
