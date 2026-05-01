import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useClases() {
  const [clases, setClases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchClases = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/clases");
      setClases(data);
    } catch (err) {
      setError("Error al cargar clases");
    } finally {
      setLoading(false);
    }
  }, []);

  const getClaseById = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/clases/${id}`);
      return data;
    } catch (err) {
      setError("Error al obtener clase");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createClase = useCallback(async (claseData) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/clases", claseData);
      await fetchClases();
      return data;
    } catch (err) {
      const msg = err.response?.data?.mensaje || "Error al crear clase";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchClases]);

  const updateClase = useCallback(async (id, claseData) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.put(`/clases/${id}`, claseData);
      await fetchClases();
      return data;
    } catch (err) {
      setError("Error al actualizar clase");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchClases]);

  const deleteClase = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.delete(`/clases/${id}`);
      await fetchClases();
      return data;
    } catch (err) {
      setError("Error al eliminar clase");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchClases]);

  const getClasesPorInstructor = useCallback(async (idEntrenador) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/clases/instructor/${idEntrenador}`);
      return data;
    } catch (err) {
      setError("Error al cargar clases del instructor");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClases();
  }, [fetchClases]);

  return { clases, loading, error, fetchClases, getClaseById, createClase, updateClase, deleteClase, getClasesPorInstructor };
}
