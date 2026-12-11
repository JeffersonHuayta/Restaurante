import React, { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { formatearSoles, obtenerFechaLocalISO } from '../../data/mesasData';
import {
  RESERVAS_LOADING,
  SET_RESERVAS,
  ADD_RESERVA,
  UPDATE_RESERVA,
  DELETE_RESERVA,
  RESERVAS_ERROR,
  SET_RESERVAS_MENSAJE,
  CLEAR_RESERVAS_ESTADO
} from '../../Reducers/reservasReducer';
import {
  listarReservasApi,
  guardarReservaApi,
  actualizarReservaApi,
  eliminarReservaApi,
  obtenerUrlBaseApi
} from '../../services/reservasApi';

/**
 * Pestaña 1 del Panel Admin: Listado de Reservas 100% conectado a MySQL + Laravel + Redux.
 */
export default function AdminReservasTab() {
  const dispatch = useDispatch();
  const { lista: reservas, loading, error, mensaje } = useSelector((state) => state.reservas);
  const listaMesas = useSelector((state) => state.mesas.lista);

  const cargarReservas = useCallback(async () => {
    dispatch({ type: RESERVAS_LOADING, payload: true });
    try {
      const data = await listarReservasApi();
      dispatch({ type: SET_RESERVAS, payload: data });
    } catch (err) {
      dispatch({ type: RESERVAS_ERROR, payload: err.message });
    }
  }, [dispatch]);

  useEffect(() => {
    cargarReservas();
  }, [cargarReservas]);

  useEffect(() => {
    if (!mensaje) return;
    const timer = setTimeout(() => dispatch({ type: CLEAR_RESERVAS_ESTADO }), 4000);
    return () => clearTimeout(timer);
  }, [mensaje, dispatch]);

  const cambiarEstado = async (reserva, nuevoEstado) => {
    try {
      const res = await actualizarReservaApi(reserva.idreserva, { estado: nuevoEstado });
      dispatch({
        type: UPDATE_RESERVA,
        payload: res.data || { ...reserva, estado: nuevoEstado }
      });
      dispatch({
        type: SET_RESERVAS_MENSAJE,
        payload: `Reserva ${reserva.codigo} actualizada a "${nuevoEstado}".`
      });
    } catch (err) {
      dispatch({ type: RESERVAS_ERROR, payload: err.message });
    }
  };

  const eliminarReserva = async (reserva) => {
    if (!window.confirm(`¿Seguro que deseas eliminar la reserva ${reserva.codigo} de la base de datos?`)) {
      return;
    }
    try {
      await eliminarReservaApi(reserva.idreserva);
      dispatch({ type: DELETE_RESERVA, payload: reserva.idreserva });
      dispatch({
        type: SET_RESERVAS_MENSAJE,
        payload: `Reserva ${reserva.codigo} eliminada correctamente.`
      });
    } catch (err) {
      dispatch({ type: RESERVAS_ERROR, payload: err.message });
    }
  };

  const crearReservaPrueba = async () => {
    const codigoGenerado = `#RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const hoyStr = obtenerFechaLocalISO(0);
    const primeraMesa = listaMesas[0];

    try {
      const res = await guardarReservaApi({
        codigo: codigoGenerado,
        nombre: 'Cliente de Prueba',
        telefono: '987 654 321',
        email: 'prueba@pasajista.pe',
        idmesa: primeraMesa ? primeraMesa.idmesa : 1,
        mesaId: primeraMesa ? primeraMesa.codigoinventario : 'M-01',
        mesa: primeraMesa ? primeraMesa.nombremessa : 'Mesa Roble 1',
        zonaNombre: primeraMesa ? primeraMesa.ubicacionmesa : 'Salón Principal',
        fecha: hoyStr,
        hora: '14:00',
        comensales: 2,
        notasAdicionales: 'Reserva de prueba registrada en MySQL.',
        monto: primeraMesa ? primeraMesa.precioadelanto : 30.0,
        metodo: 'YAPE',
        estado: 'Confirmada'
      });

      if (res && res.data) {
        dispatch({ type: ADD_RESERVA, payload: res.data });
        dispatch({
          type: SET_RESERVAS_MENSAJE,
          payload: `Reserva de prueba ${res.data.codigo} guardada en MySQL.`
        });
      }
    } catch (err) {
      dispatch({ type: RESERVAS_ERROR, payload: err.message });
    }
  };

  return (
    <div className="admin-seccion-panel">
      <div className="admin-panel-cabecera">
        <div>
          <h3 className="admin-panel-titulo">Control de Reservas </h3>
          <p className="admin-panel-subtitulo">
            Conectado en tiempo real a {obtenerUrlBaseApi()} — todas las reservas de la web se guardan aquí.
          </p>
        </div>

        <div className="admin-cabecera-botones">
          <button
            type="button"
            className="btn-accion-tabla btn-accion-dorado"
            onClick={crearReservaPrueba}
          >
            + Reserva de Prueba
          </button>
          <button
            type="button"
            className="btn-accion-tabla"
            onClick={cargarReservas}
            disabled={loading}
          >
            {loading ? 'Actualizando...' : 'Actualizar'}
          </button>
        </div>
      </div>

      {mensaje && (
        <div className="admin-alerta admin-alerta-exito" role="status">
          <span>{mensaje}</span>
        </div>
      )}

      {error && (
        <div className="admin-alerta admin-alerta-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn-accion-tabla" onClick={cargarReservas}>
            Reintentar
          </button>
        </div>
      )}

      <div className="admin-tabla-wrapper">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>Código</th>
              <th>Titular / Contacto</th>
              <th>Fecha & Hora</th>
              <th>Mesa & Comensales</th>
              <th>Notas Adicionales</th>
              <th>Garantía</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && reservas.length === 0 ? (
              <tr>
                <td colSpan="8" className="admin-tabla-vacia">
                  Cargando reservas desde MySQL...
                </td>
              </tr>
            ) : reservas.length === 0 ? (
              <tr>
                <td colSpan="8" className="admin-tabla-vacia">
                  <strong className="admin-vacia-titulo">
                    No hay reservas registradas en la base de datos por el momento.
                  </strong>
                  <span>
                    Las reservas realizadas desde la página web aparecerán aquí automáticamente.
                  </span>
                </td>
              </tr>
            ) : (
              reservas.map((res) => (
                <tr key={res.idreserva || res.codigo}>
                  <td>
                    <span className="admin-codigo-mono">{res.codigo}</span>
                  </td>
                  <td>
                    <strong className="admin-texto-blanco">{res.nombre}</strong>
                    <div className="admin-subtexto">{res.telefono}</div>
                    <div className="admin-subtexto-tenue">{res.email || 'No indicado'}</div>
                  </td>
                  <td>
                    <span className="admin-texto-claro">{res.fecha}</span>
                    <div className="admin-subtexto-dorado">{res.hora} hrs</div>
                  </td>
                  <td>
                    <strong className="admin-texto-blanco">{res.mesa}</strong>
                    {res.zonaNombre && (
                      <div className="admin-subtexto">{res.zonaNombre}</div>
                    )}
                    <div className="admin-subtexto-tenue">{res.comensales} personas</div>
                  </td>
                  <td>
                    <div className="admin-notas-celda">
                      {res.notasAdicionales || 'Sin notas adicionales'}
                    </div>
                  </td>
                  <td>
                    <strong className="admin-texto-verde">{formatearSoles(res.monto)}</strong>
                    <div className="admin-subtexto-tenue">{res.metodo}</div>
                  </td>
                  <td>
                    <select
                      value={res.estado}
                      onChange={(e) => cambiarEstado(res, e.target.value)}
                      className="select-estado-mesa"
                    >
                      <option value="Confirmada">Confirmada</option>
                      <option value="En Proceso">En Proceso</option>
                      <option value="Finalizada">Finalizada</option>
                      <option value="Cancelada">Cancelada</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-accion-tabla eliminar"
                      onClick={() => eliminarReserva(res)}
                      title="Eliminar reserva"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
