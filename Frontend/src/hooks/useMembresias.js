import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useMembresias() {
  const [membresias, setMembresias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMembresias = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/membresias");
      setMembresias(data);
    } catch (err) {
      setError("Error al cargar membresías");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembresias();
  }, [fetchMembresias]);

  return { membresias, loading, error, refetch: fetchMembresias };
}
