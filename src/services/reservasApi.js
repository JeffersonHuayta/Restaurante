// ========================================================
// SERVICIO API: GESTIÓN DE RESERVAS (100% Base de Datos MySQL)
// ========================================================

import { peticionApi, obtenerUrlBaseApi } from './apiClient';

export { obtenerUrlBaseApi };

/**
 * Normaliza un registro `Reserva` proveniente de Laravel/MySQL
 * para usarse tanto en /reservas como en el Panel Admin.
 */
export const normalizarReserva = (r) => ({
  ...r,
  idreserva: Number(r.idreserva),
  codigo: r.codigo || `#RES-${1000 + Number(r.idreserva || 0)}`,
  nombre: r.nombre || r.nombres || r.cliente || 'Cliente',
  telefono: r.telefono || '',
  email: r.correo || r.email || '',
  correo: r.correo || r.email || '',
  dni: r.dni || '',
  fecha: r.fechareserva || r.fecha || '',
  fechareserva: r.fechareserva || r.fecha || '',
  hora: r.horainicio || r.hora || '',
  horainicio: r.horainicio || r.hora || '',
  idmesa: r.idmesa ? Number(r.idmesa) : null,
  mesaId: r.mesa_codigo || r.mesaId || '',
  mesa: r.mesa_nombre || r.nombremessa || r.mesa || 'Mesa',
  mesa_nombre: r.mesa_nombre || r.nombremessa || r.mesa || 'Mesa',
  zonaNombre: r.zona_nombre || r.zonaNombre || 'Salón Principal',
  comensales: Number(r.cantidadpersonas ?? r.comensales ?? 2),
  notasAdicionales: r.notas || r.motivo || r.notasAdicionales || '',
  monto: Number(r.monto ?? 0),
  metodo: (r.tipopago || r.metodo || 'YAPE').toUpperCase(),
  codigoOperacion: r.codigo_operacion || '',
  estado: r.estado || 'Confirmada'
});

export const listarReservasApi = async () => {
  const data = await peticionApi('/listareservas', { method: 'GET' });
  return Array.isArray(data) ? data.map(normalizarReserva) : [];
};

export const guardarReservaApi = async (datosReserva) => {
  const res = await peticionApi('/savereservas', {
    method: 'POST',
    body: JSON.stringify({
      codigo: datosReserva.codigo,
      nombre: datosReserva.nombre,
      telefono: datosReserva.telefono,
      correo: datosReserva.email || datosReserva.correo || '',
      dni: datosReserva.dni || '',
      idmesa: datosReserva.idmesa || null,
      mesa_codigo: datosReserva.mesaId || datosReserva.mesa_codigo || '',
      mesa_nombre: datosReserva.mesa || datosReserva.mesa_nombre || 'Mesa',
      zona_nombre: datosReserva.zonaNombre || datosReserva.zona_nombre || 'Salón Principal',
      fechareserva: datosReserva.fecha || datosReserva.fechareserva,
      horainicio: datosReserva.hora || datosReserva.horainicio,
      cantidadpersonas: Number(datosReserva.comensales || datosReserva.cantidadpersonas || 2),
      notas: datosReserva.notasAdicionales || datosReserva.notas || '',
      monto: Number(datosReserva.monto || 0),
      tipopago: (datosReserva.metodo || datosReserva.tipopago || 'YAPE').toUpperCase(),
      codigo_operacion: datosReserva.codigoOperacion || '',
      estado: datosReserva.estado || 'Confirmada'
    })
  });
  return {
    ...res,
    data: res?.data ? normalizarReserva(res.data) : null
  };
};

export const actualizarReservaApi = async (idreserva, datos) => {
  const res = await peticionApi(`/reservas/${idreserva}`, {
    method: 'PUT',
    body: JSON.stringify(datos)
  });
  return {
    ...res,
    data: res?.data ? normalizarReserva(res.data) : null
  };
};

export const eliminarReservaApi = async (idreserva) => {
  return await peticionApi(`/reservas/${idreserva}`, { method: 'DELETE' });
};

