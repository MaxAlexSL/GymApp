import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function usePagos() {
  const [pagos, setPagos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPagosPorUsuario = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/pagos/usuario/${id}`);
      setPagos(data);
      return data;
    } catch (err) {
      setError("Error al cargar pagos");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const crearPago = useCallback(async (idUsuario, idMembresia) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/pagos", { id_usuario: idUsuario, id_membresia: idMembresia });
      return data;
    } catch (err) {
      setError("Error al crear pago");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const pagarMembresia = useCallback(async (id, metodoPago) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post(`/pagos/${id}/pagar`, { metodo_pago: metodoPago });
      return data;
    } catch (err) {
      setError("Error al procesar pago");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { pagos, loading, error, fetchPagosPorUsuario, crearPago, pagarMembresia };
}

export function useAdminPagos() {
  const [pendientes, setPendientes] = useState([]);
  const [atrasados, setAtrasados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPendientes = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/admin/pagos/pendientes");
      setPendientes(data);
    } catch (err) {
      setError("Error al cargar pagos pendientes");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAtrasados = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/admin/pagos/atrasados");
      setAtrasados(data);
    } catch (err) {
      setError("Error al cargar pagos atrasados");
    } finally {
      setLoading(false);
    }
  }, []);

  const cobrarPago = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post(`/admin/pagos/cobrar/${id}`);
      await Promise.all([fetchPendientes(), fetchAtrasados()]);
      return data;
    } catch (err) {
      setError("Error al cobrar pago");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPendientes, fetchAtrasados]);

  useEffect(() => {
    fetchPendientes();
    fetchAtrasados();
  }, [fetchPendientes, fetchAtrasados]);

  return { pendientes, atrasados, loading, error, cobrarPago, refetch: fetchPendientes };
}
