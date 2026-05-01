import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsuarios = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/usuarios");
      setUsuarios(data);
    } catch (err) {
      setError("Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  }, []);

  const getUsuarioById = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/usuarios/${id}`);
      return data;
    } catch (err) {
      setError("Error al obtener usuario");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createUsuario = useCallback(async (userData) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/usuarios", userData);
      await fetchUsuarios();
      return data;
    } catch (err) {
      const msg = err.response?.data?.mensaje || "Error al crear usuario";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchUsuarios]);

  const updateUsuario = useCallback(async (id, userData) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.put(`/usuarios/${id}`, userData);
      await fetchUsuarios();
      return data;
    } catch (err) {
      const msg = err.response?.data?.mensaje || "Error al actualizar usuario";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchUsuarios]);

  const deleteUsuario = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.delete(`/usuarios/${id}`);
      await fetchUsuarios();
      return data;
    } catch (err) {
      setError("Error al eliminar usuario");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchUsuarios]);

  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  return { usuarios, loading, error, fetchUsuarios, getUsuarioById, createUsuario, updateUsuario, deleteUsuario };
}
