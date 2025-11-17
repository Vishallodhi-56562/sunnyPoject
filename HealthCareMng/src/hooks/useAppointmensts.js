import { useEffect, useState } from "react";
import {
  getAppointments,
  addAppointment,
  deleteAppointment,
} from "../services/appointmentService";

const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getAppointments();
      setAppointments(data);
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createAppointment = async (info) => {
    try {
      await addAppointment(info);
      fetchAppointments();
    } catch (error) {
      setErr(error.message);
    }
  };

  const removeAppointment = async (id) => {
    try {
      await deleteAppointment(id);
      fetchAppointments();
    } catch (error) {
      setErr(error.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return {
    appointments,
    loading,
    err,
    createAppointment,
    removeAppointment,
    fetchAppointments,
  };
};

export default useAppointments;
