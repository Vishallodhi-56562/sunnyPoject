import { useEffect, useState } from "react";
import {
  getHistory,
  addHistory,
} from "../services/historyService";

const useHistory = (patientId = null) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const fetchHistory = async () => {
    if (!patientId) return;

    try {
      setLoading(true);
      const data = await getHistory(patientId);
      setHistory(data);
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createHistory = async (info) => {
    try {
      await addHistory(info);
      fetchHistory();
    } catch (error) {
      setErr(error.message);
    }
  };

  useEffect(() => {
    if (patientId) fetchHistory();
  }, [patientId]);

  return {
    history,
    loading,
    err,
    fetchHistory,
    createHistory,
  };
};

export default useHistory;
