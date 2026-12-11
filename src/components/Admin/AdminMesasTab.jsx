import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { formatearSoles, ZONAS_RESTAURANTE } from '../../data/mesasData';
import {
  MESAS_LOADING,
  SET_MESAS,
  ADD_MESA,
  UPDATE_MESA,
  DELETE_MESA,
  SET_MESA_SELECCIONADA,
  MESAS_ERROR,
  SET_MESAS_MENSAJE,
  CLEAR_MESAS_ESTADO
} from '../../Reducers/mesasReducer';
import {
  listarMesasApi,
  obtenerMesaApi,
  guardarMesaApi,
  actualizarMesaApi,
  eliminarMesaApi,
  liberarMesaBloqueoApi,
  obtenerUrlBaseApi
} from '../../services/mesasApi';
import CalendarioMesasOcupadas from '../Common/CalendarioMesasOcupadas';

const IMAGEN_MESA_DEFAULT =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80';

// Zonas seleccionables idénticas a las que aparecen en la web de reservas
const ZONAS_SELECCIONABLES = ZONAS_RESTAURANTE.filter((z) => z.id !== 'todas');

const obtenerLabelZona = (zonaId) => {
  const encontrada = ZONAS_SELECCIONABLES.find((z) => z.id === zonaId);
  return encontrada ? encontrada.label : zonaId;
};

const FORM_MESA_INICIAL = {
  idmesa: null,
  nombremessa: '',
  numeromesa: '',
  codigoinventario: '',
  zona: 'salon',
  descripcionmesa: '',
  cantidadsillas: 4,
  precioadelanto: 40.0,
  imagen: IMAGEN_MESA_DEFAULT,
  caracteristicas: 'Ambiente climatizado, Servicio preferencial',
  estadomesa: 'disponible',
  estadogeneral: 1
};

/**
 * Pestaña 2 del Panel Admin: Gestión de Mesas 100% conectada a MySQL + Laravel + Redux.
 */
export default function AdminMesasTab() {
  const dispatch = useDispatch();
  const { lista, loading, error, mensaje } = useSelector((state) => state.mesas);
  const reservas = useSelector((state) => state.reservas.lista);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorModal, setErrorModal] = useState('');
  const [formMesa, setFormMesa] = useState(FORM_MESA_INICIAL);

  const [busqueda, setBusqueda] = useState('');
  const [filtroZona, setFiltroZona] = useState('todas');

  // Cargar mesas desde MySQL (GET /api/mesas)
  const cargarMesas = useCallback(async () => {
    dispatch({ type: MESAS_LOADING, payload: true });
    try {
      const data = await listarMesasApi();
      dispatch({ type: SET_MESAS, payload: data });
    } catch (err) {
      dispatch({ type: MESAS_ERROR, payload: err.message });
    }
  }, [dispatch]);

  useEffect(() => {
    cargarMesas();
  }, [cargarMesas]);

  useEffect(() => {
    if (!mensaje) return;
    const timer = setTimeout(() => {
      dispatch({ type: CLEAR_MESAS_ESTADO });
    }, 4000);
    return () => clearTimeout(timer);
  }, [mensaje, dispatch]);

  const manejarSubidaImagen = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormMesa((prev) => ({ ...prev, imagen: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const abrirModalCrear = () => {
    const codigosUsados = new Set(
      lista.map((m) => (m.codigoinventario || '').toUpperCase())
    );
    let siguienteNum =
      lista.reduce((max, m) => Math.max(max, Number(m.numeromesa || 0)), 0) + 1;
    let codigoSugerido = `M-${String(siguienteNum).padStart(2, '0')}`;
    while (codigosUsados.has(codigoSugerido.toUpperCase())) {
      siguienteNum += 1;
      codigoSugerido = `M-${String(siguienteNum).padStart(2, '0')}`;
    }

    setModoEdicion(false);
    setErrorModal('');
    setFormMesa({
      ...FORM_MESA_INICIAL,
      numeromesa: siguienteNum,
      codigoinventario: codigoSugerido
    });
    dispatch({ type: SET_MESA_SELECCIONADA, payload: null });
    setModalAbierto(true);
  };

  const abrirModalEditar = async (mesa) => {
    setModoEdicion(true);
    setErrorModal('');
    setFormMesa({
      idmesa: mesa.idmesa,
      nombremessa: mesa.nombremessa || mesa.nombre || '',
      numeromesa: mesa.numeromesa || mesa.numero || 1,
      codigoinventario: mesa.codigoinventario || mesa.id || '',
      zona: ZONAS_SELECCIONABLES.some((z) => z.id === mesa.zona) ? mesa.zona : 'salon',
      descripcionmesa: mesa.descripcionmesa || mesa.descripcion || '',
      cantidadsillas: mesa.cantidadsillas || mesa.capacidad || 4,
      precioadelanto: mesa.precioadelanto ?? mesa.precioAdelanto ?? 30,
      imagen: mesa.imagen || IMAGEN_MESA_DEFAULT,
      caracteristicas: mesa.caracteristicasTexto || '',
      estadomesa: mesa.estadomesa || mesa.estado || 'disponible',
      estadogeneral: mesa.estadogeneral !== undefined ? Number(mesa.estadogeneral) : 1
    });
    setModalAbierto(true);

    try {
      const detalle = await obtenerMesaApi(mesa.idmesa);
      dispatch({ type: SET_MESA_SELECCIONADA, payload: detalle });
      setFormMesa({
        idmesa: detalle.idmesa,
        nombremessa: detalle.nombremessa || '',
        numeromesa: detalle.numeromesa || 1,
        codigoinventario: detalle.codigoinventario || '',
        zona: ZONAS_SELECCIONABLES.some((z) => z.id === detalle.zona)
          ? detalle.zona
          : 'salon',
        descripcionmesa: detalle.descripcionmesa || '',
        cantidadsillas: detalle.cantidadsillas || 4,
        precioadelanto: detalle.precioadelanto ?? 30,
        imagen: detalle.imagen || IMAGEN_MESA_DEFAULT,
        caracteristicas: detalle.caracteristicasTexto || '',
        estadomesa: detalle.estadomesa || 'disponible',
        estadogeneral:
          detalle.estadogeneral !== undefined ? Number(detalle.estadogeneral) : 1
      });
    } catch (err) {
      setErrorModal(`No se pudo refrescar el detalle desde el servidor: ${err.message}`);
    }
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setErrorModal('');
    setFormMesa(FORM_MESA_INICIAL);
    dispatch({ type: SET_MESA_SELECCIONADA, payload: null });
  };

  // Cambio rápido de disponibilidad operativa (Disponible / Mantenimiento / Ocupada)
  const cambiarDisponibilidadRapida = async (mesa, nuevoEstadoMesa) => {
    try {
      const res = await actualizarMesaApi(mesa.idmesa, {
        estadomesa: nuevoEstadoMesa
      });
      dispatch({
        type: UPDATE_MESA,
        payload: res.data || { ...mesa, estadomesa: nuevoEstadoMesa, estado: nuevoEstadoMesa }
      });
      dispatch({
        type: SET_MESAS_MENSAJE,
        payload: `Disponibilidad de "${mesa.nombremessa}" actualizada en la base de datos.`
      });
    } catch (err) {
      dispatch({ type: MESAS_ERROR, payload: err.message });
    }
  };

  // Cambio rápido de estado Activo / Inactivo en catálogo
  const cambiarActivoRapido = async (mesa, nuevoEstadoGeneral) => {
    try {
      const res = await actualizarMesaApi(mesa.idmesa, {
        estadogeneral: Number(nuevoEstadoGeneral)
      });
      dispatch({
        type: UPDATE_MESA,
        payload: res.data || { ...mesa, estadogeneral: Number(nuevoEstadoGeneral) }
      });
      dispatch({
        type: SET_MESAS_MENSAJE,
        payload: `Estado de "${mesa.nombremessa}" cambiado a ${
          Number(nuevoEstadoGeneral) === 1 ? 'Activo' : 'Inactivo'
        }.`
      });
    } catch (err) {
      dispatch({ type: MESAS_ERROR, payload: err.message });
    }
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setErrorModal('');

    const payload = {
      nombremessa: formMesa.nombremessa.trim(),
      numeromesa: parseInt(formMesa.numeromesa, 10) || 1,
      codigoinventario: formMesa.codigoinventario.trim(),
      zona: formMesa.zona,
      ubicacionmesa: obtenerLabelZona(formMesa.zona),
      descripcionmesa: formMesa.descripcionmesa.trim(),
      cantidadsillas: parseInt(formMesa.cantidadsillas, 10) || 2,
      precioadelanto: parseFloat(formMesa.precioadelanto) || 0,
      imagen: formMesa.imagen.trim() || IMAGEN_MESA_DEFAULT,
      caracteristicas: formMesa.caracteristicas.trim(),
      estadomesa: formMesa.estadomesa,
      estadogeneral: Number(formMesa.estadogeneral)
    };

    if (!payload.nombremessa || !payload.descripcionmesa) {
      setErrorModal('Completa el nombre y la descripción de la mesa.');
      return;
    }

    setGuardando(true);
    try {
      if (modoEdicion && formMesa.idmesa !== null) {
        const res = await actualizarMesaApi(formMesa.idmesa, payload);
        dispatch({
          type: UPDATE_MESA,
          payload: res.data || { idmesa: formMesa.idmesa, ...payload }
        });
        dispatch({
          type: SET_MESAS_MENSAJE,
          payload: res?.message || 'Mesa actualizada correctamente en la base de datos.'
        });
      } else {
        const res = await guardarMesaApi(payload);
        if (res && res.data) {
          dispatch({ type: ADD_MESA, payload: res.data });
        } else {
          await cargarMesas();
        }
        dispatch({
          type: SET_MESAS_MENSAJE,
          payload: res?.message || 'Mesa registrada correctamente en la base de datos.'
        });
      }
      cerrarModal();
    } catch (err) {
      setErrorModal(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const manejarEliminar = async (mesa) => {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar permanentemente "${mesa.nombremessa}" (${mesa.codigoinventario}) de la base de datos?`
    );
    if (!confirmar) return;

    try {
      const res = await eliminarMesaApi(mesa.idmesa);
      dispatch({ type: DELETE_MESA, payload: mesa.idmesa });
      dispatch({
        type: SET_MESAS_MENSAJE,
        payload: res?.message || 'Mesa eliminada correctamente.'
      });
    } catch (err) {
      dispatch({ type: MESAS_ERROR, payload: err.message });
    }
  };

  const mesasFiltradas = lista.filter((m) => {
    if (filtroZona !== 'todas' && m.zona !== filtroZona) return false;
    const q = busqueda.trim().toLowerCase();
    if (!q) return true;
    return (
      (m.nombremessa || '').toLowerCase().includes(q) ||
      (m.codigoinventario || '').toLowerCase().includes(q) ||
      (m.descripcionmesa || '').toLowerCase().includes(q) ||
      (m.ubicacionmesa || '').toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* Calendario mensual interactivo de mesas ocupadas por día (Vista Admin) */}
      <CalendarioMesasOcupadas
        modo="admin"
        mesas={lista}
        reservas={reservas}
      />

      <div className="admin-seccion-panel">
      <div className="admin-panel-cabecera">
        <div>
          <h3 className="admin-panel-titulo">Catálogo de Mesas (Base de Datos MySQL)</h3>
          <p className="admin-panel-subtitulo">
            Conectado en tiempo real a {obtenerUrlBaseApi()} — las mesas activas se muestran directamente en la página de Reservas.
          </p>
        </div>

        <div className="admin-cabecera-botones">
          <button
            type="button"
            className="btn-accion-tabla"
            onClick={cargarMesas}
            disabled={loading}
          >
            {loading ? 'Actualizando...' : 'Actualizar'}
          </button>
          <button
            type="button"
            className="btn-crear-nuevo"
            onClick={abrirModalCrear}
          >
            + Agregar Nueva Mesa
          </button>
        </div>
      </div>

      {/* Buscador y filtro por zonas de la web */}
      <div className="admin-platos-toolbar">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1 }}>
          <input
            type="text"
            className="admin-busqueda-input"
            placeholder="Buscar por nombre, código (M-01) o descripción..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <select
            className="select-estado-mesa"
            value={filtroZona}
            onChange={(e) => setFiltroZona(e.target.value)}
            style={{ padding: '10px 14px' }}
          >
            {ZONAS_RESTAURANTE.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </div>
        <span className="admin-platos-conteo">
          Mostrando {mesasFiltradas.length} de {lista.length} mesa(s)
        </span>
      </div>

      {mensaje && (
        <div className="admin-alerta admin-alerta-exito" role="status">
          <span>{mensaje}</span>
        </div>
      )}

      {error && (
        <div className="admin-alerta admin-alerta-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn-accion-tabla" onClick={cargarMesas}>
            Reintentar
          </button>
        </div>
      )}

      <div className="admin-tabla-wrapper">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>Mesa</th>
              <th>Zona</th>
              <th>Capacidad</th>
              <th>Adelanto</th>
              <th>Disponibilidad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && lista.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-tabla-vacia">
                  Cargando mesas desde MySQL...
                </td>
              </tr>
            ) : mesasFiltradas.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-tabla-vacia">
                  <strong className="admin-vacia-titulo">
                    No se encontraron mesas registradas.
                  </strong>
                  <span>Usa el botón "+ Agregar Nueva Mesa" para crear una en MySQL.</span>
                </td>
              </tr>
            ) : (
              mesasFiltradas.map((m) => (
                <tr key={m.idmesa}>
                  <td>
                    <div className="admin-plato-celda">
                      <img
                        src={m.imagen}
                        alt={m.nombremessa}
                        className="admin-plato-mini"
                      />
                      <div>
                        <strong className="admin-texto-blanco">{m.nombremessa}</strong>
                        <div
                          className="admin-subtexto"
                          style={{
                            maxWidth: '250px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {m.descripcionmesa}
                        </div>
                        <div className="admin-subtexto-tenue">
                          Mesa #{m.numeromesa} | Código: {m.codigoinventario}
                        </div>
                         {m.segundos_bloqueo > 0 && (
                          <div
                            style={{
                              color: '#B45309',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              marginTop: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              flexWrap: 'wrap'
                            }}
                          >
                            <span>
                              ⏳ Bloqueo temporal ({m.bloqueo_fecha} • {m.bloqueo_hora}) —{' '}
                              {Math.floor(m.segundos_bloqueo / 60)}:
                              {String(m.segundos_bloqueo % 60).padStart(2, '0')} min
                            </span>
                            <button
                              type="button"
                              onClick={async () => {
                                const res = await liberarMesaBloqueoApi(m.idmesa, {
                                  forzar: true
                                });
                                if (res?.data) {
                                  dispatch({ type: UPDATE_MESA, payload: res.data });
                                } else {
                                  cargarMesas();
                                }
                              }}
                              style={{
                                background: '#FEF2F2',
                                border: '1px solid #FCA5A5',
                                color: '#B91C1C',
                                borderRadius: '5px',
                                padding: '1px 7px',
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                cursor: 'pointer'
                              }}
                            >
                              Liberar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="admin-categoria-pill">
                      {obtenerLabelZona(m.zona)}
                    </span>
                  </td>
                  <td>Hasta {m.cantidadsillas} personas</td>
                  <td className="admin-texto-dorado">
                    {formatearSoles(m.precioadelanto)}
                  </td>
                  <td>
                    <select
                      value={m.estadomesa}
                      onChange={(e) => cambiarDisponibilidadRapida(m, e.target.value)}
                      className="select-estado-mesa"
                    >
                      <option value="disponible">Disponible</option>
                      <option value="proceso">Mantenimiento / Bloqueada</option>
                      <option value="ocupada">Ocupada</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={Number(m.estadogeneral)}
                      onChange={(e) => cambiarActivoRapido(m, Number(e.target.value))}
                      className="select-estado-mesa"
                    >
                      <option value={1}>Activo</option>
                      <option value={0}>Inactivo</option>
                    </select>
                  </td>
                  <td>
                    <div className="admin-acciones-celda">
                      <button
                        type="button"
                        className="btn-accion-tabla"
                        onClick={() => abrirModalEditar(m)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn-accion-tabla eliminar"
                        onClick={() => manejarEliminar(m)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Crear / Editar Mesa con todos los campos */}
      {modalAbierto && (
        <div className="admin-modal-crear" role="dialog" aria-modal="true">
          <div
            className="admin-modal-crear-card"
            style={{ maxHeight: '90vh', overflowY: 'auto' }}
          >
            <h3 className="admin-modal-titulo">
              {modoEdicion
                ? `Editar Mesa #${formMesa.numeromesa} (${formMesa.codigoinventario})`
                : 'Agregar Nueva Mesa al Restaurante'}
            </h3>

            {errorModal && (
              <div
                className="admin-alerta admin-alerta-error"
                style={{ marginBottom: '14px' }}
              >
                <span>{errorModal}</span>
              </div>
            )}

            <form onSubmit={manejarSubmit} className="admin-modal-form">
              <div className="admin-form-grid-15-1">
                <div>
                  <label className="admin-form-label">Nombre de la Mesa</label>
                  <input
                    type="text"
                    maxLength={100}
                    placeholder="Ej. Terraza Sol Poniente 2"
                    value={formMesa.nombremessa}
                    onChange={(e) =>
                      setFormMesa({ ...formMesa, nombremessa: e.target.value })
                    }
                    required
                    className="admin-form-input"
                  />
                </div>

                <div>
                  <label className="admin-form-label">Número de Mesa</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="11"
                    value={formMesa.numeromesa}
                    onChange={(e) => {
                      const num = e.target.value;
                      setFormMesa({
                        ...formMesa,
                        numeromesa: num,
                        codigoinventario: !modoEdicion && num
                          ? `M-${String(num).padStart(2, '0')}`
                          : formMesa.codigoinventario
                      });
                    }}
                    required
                    className="admin-form-input"
                  />
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div>
                  <label className="admin-form-label">Zona del Restaurante</label>
                  <select
                    value={formMesa.zona}
                    onChange={(e) =>
                      setFormMesa({ ...formMesa, zona: e.target.value })
                    }
                    className="admin-form-input"
                    required
                  >
                    {ZONAS_SELECCIONABLES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="admin-form-label">Capacidad Máxima (personas)</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    placeholder="4"
                    value={formMesa.cantidadsillas}
                    onChange={(e) =>
                      setFormMesa({ ...formMesa, cantidadsillas: e.target.value })
                    }
                    required
                    className="admin-form-input"
                  />
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div>
                  <label className="admin-form-label">
                    Precio de Reserva / Adelanto (S/.)
                  </label>
                  <input
                    type="number"
                    step="5.00"
                    min="0"
                    placeholder="40.00"
                    value={formMesa.precioadelanto}
                    onChange={(e) =>
                      setFormMesa({ ...formMesa, precioadelanto: e.target.value })
                    }
                    required
                    className="admin-form-input"
                  />
                </div>

                <div>
                  <label className="admin-form-label">Código Inventario</label>
                  <input
                    type="text"
                    maxLength={20}
                    placeholder="Ej. M-11"
                    value={formMesa.codigoinventario}
                    onChange={(e) =>
                      setFormMesa({
                        ...formMesa,
                        codigoinventario: e.target.value
                      })
                    }
                    required
                    className="admin-form-input"
                  />
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div>
                  <label className="admin-form-label">Disponibilidad Operativa</label>
                  <select
                    value={formMesa.estadomesa}
                    onChange={(e) =>
                      setFormMesa({ ...formMesa, estadomesa: e.target.value })
                    }
                    className="admin-form-input"
                  >
                    <option value="disponible">Disponible</option>
                    <option value="proceso">Mantenimiento / Bloqueada</option>
                    <option value="ocupada">Ocupada</option>
                  </select>
                </div>

                <div>
                  <label className="admin-form-label">Estado de la Mesa</label>
                  <select
                    value={formMesa.estadogeneral}
                    onChange={(e) =>
                      setFormMesa({
                        ...formMesa,
                        estadogeneral: Number(e.target.value)
                      })
                    }
                    className="admin-form-input"
                  >
                    <option value={1}>Activo (Visible en la Web)</option>
                    <option value={0}>Inactivo (Oculto en la Web)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="admin-form-label">Descripción del Ambiente</label>
                <textarea
                  rows={2}
                  placeholder="Describe la ubicación, mobiliario e iluminación de la mesa..."
                  value={formMesa.descripcionmesa}
                  onChange={(e) =>
                    setFormMesa({ ...formMesa, descripcionmesa: e.target.value })
                  }
                  required
                  className="admin-form-input"
                  style={{ fontFamily: 'inherit', resize: 'vertical' }}
                />
              </div>

              <div>
                <label className="admin-form-label">
                  Imagen del Ambiente (URL o Archivo Local)
                </label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px' }}>
                  {formMesa.imagen && (
                    <img
                      src={formMesa.imagen}
                      alt="Vista previa"
                      className="admin-plato-mini"
                    />
                  )}
                  <input
                    type="text"
                    placeholder="https://... o selecciona una foto abajo"
                    value={formMesa.imagen}
                    onChange={(e) =>
                      setFormMesa({ ...formMesa, imagen: e.target.value })
                    }
                    className="admin-form-input"
                  />
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={manejarSubidaImagen}
                  className="admin-file-input"
                />
              </div>

              <div className="admin-modal-acciones">
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="btn-modal-cancelar"
                  disabled={guardando}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-crear-nuevo"
                  disabled={guardando}
                >
                  {guardando
                    ? 'Guardando...'
                    : modoEdicion
                    ? 'Guardar Cambios'
                    : 'Registrar Mesa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </>
  );
}
