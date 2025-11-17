import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  loginUser,
  registerUser,
  fetchUserRole,
} from "../services/authService";

const useAuth = () => {
  const { user, role, setRole, logout } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    setError("");

    try {
      const uid = await loginUser(email, password);
      const userRole = await fetchUserRole(uid);
      setRole(userRole);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, name, role) => {
    setLoading(true);
    setError("");

    try {
      const uid = await registerUser(email, password, name, role);
      setRole(role);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    role,
    error,
    loading,
    login,
    register,
    logout,
  };
};

export default useAuth;
