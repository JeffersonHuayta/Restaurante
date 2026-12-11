// ========================================================
// SERVICIO API: GESTIÓN DE MESAS Y BLOQUEO TEMPORAL (MySQL)
// ========================================================

import { peticionApi, obtenerUrlBaseApi } from './apiClient';

export { obtenerUrlBaseApi };

const KEY_TOKEN_CLIENTE = 'pasajista_cliente_lock_token';
const KEY_BLOQUEOS_LOCAL = 'pasajista_bloqueos_temporales_v1';

/**
 * Identificador único de la pestaña/sesión actual para distinguir quién bloqueó la mesa.
 */
export const obtenerTokenSesionReserva = () => {
  let token = sessionStorage.getItem(KEY_TOKEN_CLIENTE);
  if (!token) {
    token = `cli_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    sessionStorage.setItem(KEY_TOKEN_CLIENTE, token);
  }
  return token;
};

export const leerBloqueosLocales = () => {
  try {
    const raw = localStorage.getItem(KEY_BLOQUEOS_LOCAL);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const ahora = Math.floor(Date.now() / 1000);
    const vigentes = {};
    Object.entries(parsed).forEach(([k, val]) => {
      const latidoVigente = !val.latido || ahora - val.latido <= 14;
      if (val && val.expira > ahora && latidoVigente) {
        vigentes[k] = val;
      }
    });
    return vigentes;
  } catch {
    return {};
  }
};

export const guardarBloqueoLocal = (idmesa, fecha, hora, expira, token) => {
  try {
    const ahora = Math.floor(Date.now() / 1000);
    const actuales = leerBloqueosLocales();
    actuales[`${idmesa}_${fecha}_${hora}`] = {
      idmesa,
      fecha,
      hora,
      expira,
      token,
      latido: ahora
    };
    localStorage.setItem(KEY_BLOQUEOS_LOCAL, JSON.stringify(actuales));
    window.dispatchEvent(new Event('bloqueo_mesa_actualizado'));
  } catch {}
};

export const actualizarLatidoLocal = (idmesa) => {
  try {
    const raw = localStorage.getItem(KEY_BLOQUEOS_LOCAL);
    if (!raw) return;
    const actuales = JSON.parse(raw);
    const ahora = Math.floor(Date.now() / 1000);
    let cambio = false;
    Object.keys(actuales).forEach((k) => {
      if (String(actuales[k]?.idmesa) === String(idmesa)) {
        actuales[k].latido = ahora;
        cambio = true;
      }
    });
    if (cambio) {
      localStorage.setItem(KEY_BLOQUEOS_LOCAL, JSON.stringify(actuales));
    }
  } catch {}
};

export const eliminarBloqueoLocal = (idmesa) => {
  try {
    const actuales = leerBloqueosLocales();
    Object.keys(actuales).forEach((k) => {
      if (String(actuales[k].idmesa) === String(idmesa)) {
        delete actuales[k];
      }
    });
    localStorage.setItem(KEY_BLOQUEOS_LOCAL, JSON.stringify(actuales));
    window.dispatchEvent(new Event('bloqueo_mesa_actualizado'));
  } catch {}
};

/**
 * Normaliza un registro `Mesa` proveniente de Laravel/MySQL
 */
export const normalizarMesa = (m) => {
  const numero = Number(m.numeromesa || m.numero || m.idmesa || 1);
  const codigo =
    m.codigoinventario || m.id || `M-${String(numero).padStart(2, '0')}`;

  return {
    ...m,
    idmesa: Number(m.idmesa),
    id: codigo,
    codigoinventario: codigo,
    numeromesa: numero,
    numero,
    nombremessa: m.nombremessa || m.nombre || `Mesa ${numero}`,
    nombre: m.nombremessa || m.nombre || `Mesa ${numero}`,
    zona: m.zona || 'salon',
    ubicacionmesa: m.ubicacionmesa || m.zonaNombre || 'Salón Principal',
    zonaNombre: m.ubicacionmesa || m.zonaNombre || 'Salón Principal',
    descripcionmesa: m.descripcionmesa || m.descripcion || '',
    descripcion: m.descripcionmesa || m.descripcion || '',
    cantidadsillas: Number(m.cantidadsillas ?? m.capacidad ?? 4),
    capacidad: Number(m.cantidadsillas ?? m.capacidad ?? 4),
    precioadelanto: Number(m.precioadelanto ?? m.precioAdelanto ?? 30),
    precioAdelanto: Number(m.precioadelanto ?? m.precioAdelanto ?? 30),
    imagen:
      m.imagen ||
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    estadomesa: m.estadomesa || m.estado || 'disponible',
    estado: m.estadomesa || m.estado || 'disponible',
    bloqueo_expira: m.bloqueo_expira ? Number(m.bloqueo_expira) : null,
    bloqueo_fecha: m.bloqueo_fecha || null,
    bloqueo_hora: m.bloqueo_hora || null,
    bloqueo_token: m.bloqueo_token || null,
    segundos_bloqueo: m.segundos_bloqueo ? Number(m.segundos_bloqueo) : 0,
    estadogeneral: m.estadogeneral !== undefined ? Number(m.estadogeneral) : 1
  };
};

export const listarMesasApi = async () => {
  const data = await peticionApi('/mesas', { method: 'GET' });
  return Array.isArray(data) ? data.map(normalizarMesa) : [];
};

export const obtenerMesaApi = async (idmesa) => {
  const data = await peticionApi(`/mesas/${idmesa}`, { method: 'GET' });
  return normalizarMesa(data);
};

export const bloquearMesaTemporalApi = async (idmesa, { fecha, hora, duracion = 600 }) => {
  const token = obtenerTokenSesionReserva();
  const expiraLocal = Math.floor(Date.now() / 1000) + duracion;
  guardarBloqueoLocal(idmesa, fecha, hora, expiraLocal, token);

  const res = await peticionApi(`/mesas/${idmesa}/bloquear`, {
    method: 'POST',
    body: JSON.stringify({ fecha, hora, token, duracion })
  });
  return {
    ...res,
    data: res?.data ? normalizarMesa(res.data) : null
  };
};

export const latidoBloqueoMesaApi = async (idmesa) => {
  if (!idmesa) return;
  const token = obtenerTokenSesionReserva();
  actualizarLatidoLocal(idmesa);
  try {
    await peticionApi(`/mesas/${idmesa}/latido`, {
      method: 'POST',
      body: JSON.stringify({ token })
    });
  } catch {}
};

export const liberarMesaBloqueoApi = async (idmesa, { forzar = false } = {}) => {
  if (!idmesa) return { success: true };
  const token = obtenerTokenSesionReserva();
  eliminarBloqueoLocal(idmesa);

  try {
    const res = await peticionApi(`/mesas/${idmesa}/liberar`, {
      method: 'POST',
      body: JSON.stringify({ token, forzar })
    });
    return {
      ...res,
      data: res?.data ? normalizarMesa(res.data) : null
    };
  } catch {
    return { success: true };
  }
};

/**
 * Libera inmediatamente el bloqueo temporal cuando el cliente cierra la pestaña,
 * recarga o abandona el protocolo de reserva (sin preflight CORS para sendBeacon).
 */
export const liberarMesaSalidaInmediata = (idmesa) => {
  if (!idmesa) return;
  const token = obtenerTokenSesionReserva();
  eliminarBloqueoLocal(idmesa);

  const url = `${obtenerUrlBaseApi()}/mesas/${idmesa}/liberar`;
  const params = new URLSearchParams();
  params.append('token', token);
  params.append('forzar', '1');

  let enviado = false;
  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    try {
      enviado = navigator.sendBeacon(url, params);
    } catch {
      enviado = false;
    }
  }

  if (!enviado && typeof fetch === 'function') {
    try {
      fetch(url, {
        method: 'POST',
        body: params,
        keepalive: true
      }).catch(() => {});
    } catch {}
  }
};

export const guardarMesaApi = async (datosMesa) => {
  const res = await peticionApi('/savemesas', {
    method: 'POST',
    body: JSON.stringify({
      nombremessa: datosMesa.nombremessa,
      numeromesa: Number(datosMesa.numeromesa),
      codigoinventario: datosMesa.codigoinventario || undefined,
      zona: datosMesa.zona,
      ubicacionmesa: datosMesa.ubicacionmesa,
      descripcionmesa: datosMesa.descripcionmesa,
      cantidadsillas: Number(datosMesa.cantidadsillas),
      precioadelanto: Number(datosMesa.precioadelanto),
      imagen: datosMesa.imagen,
      estadomesa: datosMesa.estadomesa || 'disponible',
      estadogeneral: Number(datosMesa.estadogeneral ?? 1)
    })
  });
  return {
    ...res,
    data: res?.data ? normalizarMesa(res.data) : null
  };
};

export const actualizarMesaApi = async (idmesa, datosMesa) => {
  const payload = {};
  if (datosMesa.nombremessa !== undefined) payload.nombremessa = datosMesa.nombremessa;
  if (datosMesa.numeromesa !== undefined) payload.numeromesa = Number(datosMesa.numeromesa);
  if (datosMesa.codigoinventario !== undefined) {
    payload.codigoinventario = datosMesa.codigoinventario;
  }
  if (datosMesa.zona !== undefined) payload.zona = datosMesa.zona;
  if (datosMesa.ubicacionmesa !== undefined) payload.ubicacionmesa = datosMesa.ubicacionmesa;
  if (datosMesa.descripcionmesa !== undefined) {
    payload.descripcionmesa = datosMesa.descripcionmesa;
  }
  if (datosMesa.cantidadsillas !== undefined) {
    payload.cantidadsillas = Number(datosMesa.cantidadsillas);
  }
  if (datosMesa.precioadelanto !== undefined) {
    payload.precioadelanto = Number(datosMesa.precioadelanto);
  }
  if (datosMesa.imagen !== undefined) payload.imagen = datosMesa.imagen;
  if (datosMesa.estadomesa !== undefined) payload.estadomesa = datosMesa.estadomesa;
  if (datosMesa.estadogeneral !== undefined) {
    payload.estadogeneral = Number(datosMesa.estadogeneral);
  }

  const res = await peticionApi(`/mesas/${idmesa}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
  return {
    ...res,
    data: res?.data ? normalizarMesa(res.data) : null
  };
};

export const eliminarMesaApi = async (idmesa) => {
  return await peticionApi(`/mesas/${idmesa}`, { method: 'DELETE' });
};
