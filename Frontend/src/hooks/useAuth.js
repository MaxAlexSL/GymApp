import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("usuario");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("usuario");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  const login = useCallback(async (correo, password) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/usuarios/login", { correo, password });
      if (data && data.rol) {
        localStorage.setItem("usuario", JSON.stringify(data));
        setUser(data);
        return data;
      }
    } catch (err) {
      const msg = err.response?.data?.mensaje || "Error al iniciar sesión";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/usuarios", userData);
      return data;
    } catch (err) {
      const msg = err.response?.data?.mensaje || "Error al registrar";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    localStorage.removeItem("rol");
    localStorage.removeItem("correo");
    setUser(null);
    window.location.href = "/";
  }, []);

  return { user, loading, error, login, register, logout, isAuthenticated: !!user };
}
