// ========================================================
// SERVICIO API: CATÁLOGO DE PLATOS (100% Base de Datos MySQL)
// ========================================================

import { peticionApi, obtenerUrlBaseApi } from './apiClient';

export { obtenerUrlBaseApi };

/**
 * Normaliza un registro `Plato` proveniente de Laravel/MySQL
 * para usarse tanto en el Panel Admin como en la Vitrina Gastronómica pública.
 */
export const normalizarPlato = (p) => ({
  ...p,
  idplato: Number(p.idplato),
  id: Number(p.idplato),
  nombreplato: p.nombreplato || p.nombre || '',
  nombre: p.nombreplato || p.nombre || '',
  categoria: p.categoria || 'entradas',
  descripcion: p.descripcion || '',
  precio: Number(p.precio || 0),
  imagen:
    p.imagen ||
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  tiempopreparacion: p.tiempopreparacion || p.tiempoPreparacion || '15-20 min',
  tiempoPreparacion: p.tiempopreparacion || p.tiempoPreparacion || '15-20 min',
  esespecialidad: Number(p.esespecialidad ?? (p.esEspecialidad ? 1 : 0)),
  esEspecialidad: Number(p.esespecialidad ?? (p.esEspecialidad ? 1 : 0)) === 1,
  estadoplato: p.estadoplato !== undefined ? Number(p.estadoplato) : 1
});

export const listarPlatosApi = async () => {
  const data = await peticionApi('/listarplatos', { method: 'GET' });
  return Array.isArray(data) ? data.map(normalizarPlato) : [];
};

export const obtenerPlatoApi = async (idplato) => {
  const data = await peticionApi(`/platos/${idplato}`, { method: 'GET' });
  return normalizarPlato(data);
};

export const guardarPlatoApi = async (datosPlato) => {
  const res = await peticionApi('/saveplatos', {
    method: 'POST',
    body: JSON.stringify({
      nombreplato: datosPlato.nombreplato,
      categoria: datosPlato.categoria,
      descripcion: datosPlato.descripcion,
      precio: Number(datosPlato.precio),
      imagen: datosPlato.imagen,
      tiempopreparacion: datosPlato.tiempopreparacion,
      esespecialidad: Number(datosPlato.esespecialidad ? 1 : 0),
      estadoplato: Number(datosPlato.estadoplato ?? 1)
    })
  });
  return {
    ...res,
    data: res?.data ? normalizarPlato(res.data) : null
  };
};

export const actualizarPlatoApi = async (idplato, datosPlato) => {
  const payload = {};
  if (datosPlato.nombreplato !== undefined) payload.nombreplato = datosPlato.nombreplato;
  if (datosPlato.categoria !== undefined) payload.categoria = datosPlato.categoria;
  if (datosPlato.descripcion !== undefined) payload.descripcion = datosPlato.descripcion;
  if (datosPlato.precio !== undefined) payload.precio = Number(datosPlato.precio);
  if (datosPlato.imagen !== undefined) payload.imagen = datosPlato.imagen;
  if (datosPlato.tiempopreparacion !== undefined) {
    payload.tiempopreparacion = datosPlato.tiempopreparacion;
  }
  if (datosPlato.esespecialidad !== undefined) {
    payload.esespecialidad = Number(datosPlato.esespecialidad ? 1 : 0);
  }
  if (datosPlato.estadoplato !== undefined) {
    payload.estadoplato = Number(datosPlato.estadoplato);
  }

  const res = await peticionApi(`/platos/${idplato}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
  return {
    ...res,
    data: res?.data ? normalizarPlato(res.data) : null
  };
};

export const eliminarPlatoApi = async (idplato) => {
  return await peticionApi(`/platos/${idplato}`, { method: 'DELETE' });
};
