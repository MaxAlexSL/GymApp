import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useReservas() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReservas = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/reservas");
      setReservas(data);
    } catch (err) {
      setError("Error al cargar reservas");
    } finally {
      setLoading(false);
    }
  }, []);

  const createReserva = useCallback(async (reservaData) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/reservas", reservaData);
      await fetchReservas();
      return data;
    } catch (err) {
      setError("Error al crear reserva");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchReservas]);

  const updateReserva = useCallback(async (id, estado) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.put(`/reservas/${id}`, { estado });
      await fetchReservas();
      return data;
    } catch (err) {
      setError("Error al actualizar reserva");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchReservas]);

  const deleteReserva = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.delete(`/reservas/${id}`);
      await fetchReservas();
      return data;
    } catch (err) {
      setError("Error al eliminar reserva");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchReservas]);

  useEffect(() => {
    fetchReservas();
  }, [fetchReservas]);

  return { reservas, loading, error, fetchReservas, createReserva, updateReserva, deleteReserva };
}

export function useMisReservas(correo) {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMisReservas = useCallback(async () => {
    if (!correo) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/mis-reservas", { params: { correo } });
      setReservas(data);
    } catch (err) {
      setError("Error al cargar mis reservas");
    } finally {
      setLoading(false);
    }
  }, [correo]);

  useEffect(() => {
    fetchMisReservas();
  }, [fetchMisReservas]);

  return { reservas, loading, error, refetch: fetchMisReservas };
}

export function useMiMembresia(idUsuario) {
  const [membresia, setMembresia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMiMembresia = useCallback(async () => {
    if (!idUsuario) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/mi-membresia", { params: { id_usuario: idUsuario } });
      setMembresia(data);
    } catch (err) {
      setError("Error al cargar membresía");
    } finally {
      setLoading(false);
    }
  }, [idUsuario]);

  useEffect(() => {
    fetchMiMembresia();
  }, [fetchMiMembresia]);

  return { membresia, loading, error, refetch: fetchMiMembresia };
}

export function useClasesCliente(idUsuario) {
  const [clases, setClases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchClases = useCallback(async () => {
    if (!idUsuario) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/cliente/clases/${idUsuario}`);
      setClases(data);
    } catch (err) {
      setError("Error al cargar clases");
    } finally {
      setLoading(false);
    }
  }, [idUsuario]);

  const reservarClase = useCallback(async (idHorario, idUsuario) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/cliente/reservar", { idHorario, idUsuario });
      await fetchClases();
      return data;
    } catch (err) {
      setError("Error al reservar clase");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchClases]);

  const cancelarReserva = useCallback(async (idHorario, idUsuario) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/cliente/cancelar", { idHorario, idUsuario });
      await fetchClases();
      return data;
    } catch (err) {
      setError("Error al cancelar reserva");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchClases]);

  useEffect(() => {
    fetchClases();
  }, [fetchClases]);

  return { clases, loading, error, reservarClase, cancelarReserva, refetch: fetchClases };
}
