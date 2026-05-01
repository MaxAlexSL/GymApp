import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

export function useMisClases(correo) {
  const [clases, setClases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMisClases = useCallback(async () => {
    if (!correo) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/mis-clases", { params: { correo } });
      setClases(data);
    } catch (err) {
      setError("Error al cargar mis clases");
    } finally {
      setLoading(false);
    }
  }, [correo]);

  useEffect(() => {
    fetchMisClases();
  }, [fetchMisClases]);

  return { clases, loading, error, refetch: fetchMisClases };
}

export function useHorarios() {
  const [horarios, setHorarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHorarios = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/horarios");
      setHorarios(data);
    } catch (err) {
      setError("Error al cargar horarios");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHorariosByInstructor = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/horarios/instructor/${id}`);
      return data;
    } catch (err) {
      setError("Error al cargar horarios del instructor");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteHorario = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.delete(`/horarios/${id}`);
      await fetchHorarios();
      return data;
    } catch (err) {
      setError("Error al eliminar horario");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchHorarios]);

  useEffect(() => {
    fetchHorarios();
  }, [fetchHorarios]);

  return { horarios, loading, error, fetchHorarios, fetchHorariosByInstructor, deleteHorario };
}

export function useAsistencias() {
  const [clases, setClases] = useState([]);
  const [horariosClase, setHorariosClase] = useState([]);
  const [reservasHorario, setReservasHorario] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchClasesInstructor = useCallback(async (instructorId) => {
    if (!instructorId) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/asistencias/instructor/${instructorId}/clases`);
      setClases(data);
    } catch (err) {
      setError("Error al cargar clases");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHorariosByClase = useCallback(async (claseId) => {
    if (!claseId) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/asistencias/clase/${claseId}/horarios`);
      setHorariosClase(data);
    } catch (err) {
      setError("Error al cargar horarios");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchReservasByHorario = useCallback(async (horarioId) => {
    if (!horarioId) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/asistencias/horario/${horarioId}/reservas`);
      setReservasHorario(data);
    } catch (err) {
      setError("Error al cargar reservas");
    } finally {
      setLoading(false);
    }
  }, []);

  const marcarAsistencia = useCallback(async (idReserva, presente) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/asistencias/marcar", { id_reserva: idReserva, presente });
      return data;
    } catch (err) {
      setError("Error al marcar asistencia");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { clases, horariosClase, reservasHorario, loading, error, fetchClasesInstructor, fetchHorariosByClase, fetchReservasByHorario, marcarAsistencia };
}

export function useAlumnos() {
  const [alumnos, setAlumnos] = useState([]);
  const [clasesAlumno, setClasesAlumno] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchAlumnosInstructor = useCallback(async (instructorId) => {
    if (!instructorId) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/alumnos/instructor/${instructorId}`);
      setAlumnos(data);
    } catch (err) {
      setError("Error al cargar alumnos");
    } finally {
      setLoading(false);
    }
  }, [instructorId]);

  const fetchClasesAlumno = useCallback(async (instructorId, alumnoId) => {
    if (!instructorId || !alumnoId) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/alumnos/instructor/${instructorId}/alumno/${alumnoId}`);
      setClasesAlumno(data);
    } catch (err) {
      setError("Error al cargar clases del alumno");
    } finally {
      setLoading(false);
    }
  }, []);

  return { alumnos, clasesAlumno, loading, error, fetchAlumnosInstructor, fetchClasesAlumno };
}
