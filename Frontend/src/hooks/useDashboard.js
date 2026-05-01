import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useAdminDashboard() {
  const [stats, setStats] = useState(null);
  const [estadisticas, setEstadisticas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/admin/stats");
      setStats(data);
    } catch (err) {
      setError("Error al cargar estadísticas");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchEstadisticas = useCallback(async () => {
    try {
      const { data } = await api.get("/admin/estadisticas");
      setEstadisticas(data);
    } catch (err) {
      console.error("Error al cargar estadísticas semana:", err);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    fetchEstadisticas();
  }, [fetchStats, fetchEstadisticas]);

  return { stats, estadisticas, loading, error, refetch: fetchStats };
}

export function useClientDashboard(idUsuario) {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    if (!idUsuario) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/cliente/dashboard/${idUsuario}`);
      setDashboard(data);
    } catch (err) {
      setError("Error al cargar dashboard");
    } finally {
      setLoading(false);
    }
  }, [idUsuario]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return { dashboard, loading, error, refetch: fetchDashboard };
}

export function useReportes() {
  const [reportes, setReportes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReporte = useCallback(async (tipo, params = {}) => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams(params).toString();
      const { data } = await api.get(`/admin/reportes/${tipo}?${query}`);
      setReportes(data);
      return data;
    } catch (err) {
      setError("Error al cargar reportes");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { reportes, loading, error, fetchReporte };
}
