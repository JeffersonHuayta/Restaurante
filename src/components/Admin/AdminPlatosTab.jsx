import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CATEGORIAS } from '../../data/platosData';
import { formatearSoles } from '../../data/mesasData';
import {
  PLATOS_LOADING,
  SET_PLATOS,
  ADD_PLATO,
  UPDATE_PLATO,
  DELETE_PLATO,
  SET_PLATO_SELECCIONADO,
  PLATOS_ERROR,
  SET_PLATOS_MENSAJE,
  CLEAR_PLATOS_ESTADO
} from '../../Reducers/platosReducer';
import {
  listarPlatosApi,
  obtenerPlatoApi,
  guardarPlatoApi,
  actualizarPlatoApi,
  eliminarPlatoApi,
  obtenerUrlBaseApi
} from '../../services/platosApi';

const IMAGEN_PLATO_DEFAULT =
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80';

// Categorías seleccionables idénticas a las pestañas de la web pública
const CATEGORIAS_SELECCIONABLES = CATEGORIAS.filter((c) => c.id !== 'especialidades');

const obtenerLabelCategoria = (catId) => {
  const encontrada = CATEGORIAS.find((c) => c.id === catId);
  return encontrada ? encontrada.label : catId;
};

const FORM_INICIAL = {
  idplato: null,
  nombreplato: '',
  categoria: 'entradas',
  descripcion: '',
  precio: '',
  imagen: IMAGEN_PLATO_DEFAULT,
  tiempopreparacion: '15-20 min',
  esespecialidad: false,
  estadoplato: 1
};

/**
 * Pestaña 3 del Panel Admin: Catálogo de Platos 100% conectado a MySQL + Laravel + Redux.
 */
export default function AdminPlatosTab() {
  const dispatch = useDispatch();
  const { lista, loading, error, mensaje } = useSelector((state) => state.platos);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorModal, setErrorModal] = useState('');
  const [formPlato, setFormPlato] = useState(FORM_INICIAL);

  const [busqueda, setBusqueda] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('todas');

  // Cargar platos desde MySQL (GET /api/listarplatos)
  const cargarPlatos = useCallback(async () => {
    dispatch({ type: PLATOS_LOADING, payload: true });
    try {
      const data = await listarPlatosApi();
      dispatch({ type: SET_PLATOS, payload: data });
    } catch (err) {
      dispatch({ type: PLATOS_ERROR, payload: err.message });
    }
  }, [dispatch]);

  useEffect(() => {
    cargarPlatos();
  }, [cargarPlatos]);

  // Limpiar alerta de éxito automáticamente tras 4 segundos
  useEffect(() => {
    if (!mensaje) return;
    const timer = setTimeout(() => {
      dispatch({ type: CLEAR_PLATOS_ESTADO });
    }, 4000);
    return () => clearTimeout(timer);
  }, [mensaje, dispatch]);

  // Convertir archivo de imagen seleccionado a Base64
  const manejarSubidaImagen = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormPlato((prev) => ({ ...prev, imagen: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const abrirModalCrear = () => {
    setModoEdicion(false);
    setErrorModal('');
    setFormPlato(FORM_INICIAL);
    dispatch({ type: SET_PLATO_SELECCIONADO, payload: null });
    setModalAbierto(true);
  };

  const abrirModalEditar = async (plato) => {
    setModoEdicion(true);
    setErrorModal('');
    setFormPlato({
      idplato: plato.idplato,
      nombreplato: plato.nombreplato || '',
      categoria: CATEGORIAS_SELECCIONABLES.some((c) => c.id === plato.categoria)
        ? plato.categoria
        : 'entradas',
      descripcion: plato.descripcion || '',
      precio: plato.precio !== undefined ? String(plato.precio) : '',
      imagen: plato.imagen || IMAGEN_PLATO_DEFAULT,
      tiempopreparacion: plato.tiempopreparacion || '15-20 min',
      esespecialidad: Number(plato.esespecialidad) === 1,
      estadoplato: plato.estadoplato !== undefined ? Number(plato.estadoplato) : 1
    });
    setModalAbierto(true);

    try {
      const detalle = await obtenerPlatoApi(plato.idplato);
      dispatch({ type: SET_PLATO_SELECCIONADO, payload: detalle });
      setFormPlato({
        idplato: detalle.idplato,
        nombreplato: detalle.nombreplato || '',
        categoria: CATEGORIAS_SELECCIONABLES.some((c) => c.id === detalle.categoria)
          ? detalle.categoria
          : 'entradas',
        descripcion: detalle.descripcion || '',
        precio: detalle.precio !== undefined ? String(detalle.precio) : '',
        imagen: detalle.imagen || IMAGEN_PLATO_DEFAULT,
        tiempopreparacion: detalle.tiempopreparacion || '15-20 min',
        esespecialidad: Number(detalle.esespecialidad) === 1,
        estadoplato: detalle.estadoplato !== undefined ? Number(detalle.estadoplato) : 1
      });
    } catch (err) {
      setErrorModal(`No se pudo refrescar el detalle desde el servidor: ${err.message}`);
    }
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setErrorModal('');
    setFormPlato(FORM_INICIAL);
    dispatch({ type: SET_PLATO_SELECCIONADO, payload: null });
  };

  // Cambiar rápidamente el estado Activo / Inactivo desde la tabla
  const cambiarEstadoRapido = async (plato, nuevoEstado) => {
    try {
      const res = await actualizarPlatoApi(plato.idplato, {
        estadoplato: Number(nuevoEstado)
      });
      dispatch({
        type: UPDATE_PLATO,
        payload: res.data || { ...plato, estadoplato: Number(nuevoEstado) }
      });
      dispatch({
        type: SET_PLATOS_MENSAJE,
        payload: `Estado de "${plato.nombreplato}" actualizado a ${Number(nuevoEstado) === 1 ? 'Activo' : 'Inactivo'
          }.`
      });
    } catch (err) {
      dispatch({ type: PLATOS_ERROR, payload: err.message });
    }
  };

  // Guardar nuevo plato (POST) o cambios de edición (PUT)
  const manejarSubmit = async (e) => {
    e.preventDefault();
    setErrorModal('');

    const payload = {
      nombreplato: formPlato.nombreplato.trim(),
      categoria: formPlato.categoria,
      descripcion: formPlato.descripcion.trim(),
      precio: parseFloat(formPlato.precio) || 0,
      imagen: formPlato.imagen.trim() || IMAGEN_PLATO_DEFAULT,
      tiempopreparacion: formPlato.tiempopreparacion.trim() || '15-20 min',
      esespecialidad: formPlato.esespecialidad ? 1 : 0,
      estadoplato: Number(formPlato.estadoplato)
    };

    if (!payload.nombreplato || !payload.descripcion) {
      setErrorModal('Completa el nombre y la descripción del plato.');
      return;
    }

    setGuardando(true);
    try {
      if (modoEdicion && formPlato.idplato !== null) {
        const res = await actualizarPlatoApi(formPlato.idplato, payload);
        dispatch({
          type: UPDATE_PLATO,
          payload: res.data || { idplato: formPlato.idplato, ...payload }
        });
        dispatch({
          type: SET_PLATOS_MENSAJE,
          payload: res?.message || 'Plato actualizado correctamente en la base de datos.'
        });
      } else {
        const res = await guardarPlatoApi(payload);
        if (res && res.data) {
          dispatch({ type: ADD_PLATO, payload: res.data });
        } else {
          await cargarPlatos();
        }
        dispatch({
          type: SET_PLATOS_MENSAJE,
          payload: res?.message || 'Plato registrado correctamente en la base de datos.'
        });
      }
      cerrarModal();
    } catch (err) {
      setErrorModal(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const manejarEliminar = async (plato) => {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar permanentemente "${plato.nombreplato}" de la base de datos?`
    );
    if (!confirmar) return;

    try {
      const res = await eliminarPlatoApi(plato.idplato);
      dispatch({ type: DELETE_PLATO, payload: plato.idplato });
      dispatch({
        type: SET_PLATOS_MENSAJE,
        payload: res?.message || 'Plato eliminado correctamente.'
      });
    } catch (err) {
      dispatch({ type: PLATOS_ERROR, payload: err.message });
    }
  };

  // Filtrar platos por búsqueda y categoría de la web
  const platosFiltrados = lista.filter((p) => {
    if (filtroCategoria === 'especialidades' && Number(p.esespecialidad) !== 1) {
      return false;
    }
    if (
      filtroCategoria !== 'todas' &&
      filtroCategoria !== 'especialidades' &&
      p.categoria !== filtroCategoria
    ) {
      return false;
    }

    const q = busqueda.trim().toLowerCase();
    if (!q) return true;
    return (
      String(p.idplato).includes(q) ||
      (p.nombreplato || '').toLowerCase().includes(q) ||
      (p.descripcion || '').toLowerCase().includes(q) ||
      obtenerLabelCategoria(p.categoria).toLowerCase().includes(q)
    );
  });

  return (
    <div className="admin-seccion-panel">
      <div className="admin-panel-cabecera">
        <div>
          <h3 className="admin-panel-titulo">Catálogo de Platos</h3>
          <p className="admin-panel-subtitulo">
            Conectado en tiempo real a {obtenerUrlBaseApi()} — los platos activos se publican directo en la Vitrina Gastronómica.
          </p>
        </div>

        <div className="admin-cabecera-botones">
          <button
            type="button"
            className="btn-accion-tabla"
            onClick={cargarPlatos}
            disabled={loading}
          >
            {loading ? 'Actualizando...' : 'Actualizar'}
          </button>
          <button
            type="button"
            className="btn-crear-nuevo"
            onClick={abrirModalCrear}
          >
            + Agregar Nuevo Plato
          </button>
        </div>
      </div>

      {/* Barra de búsqueda y filtro por categorías de la web */}
      <div className="admin-platos-toolbar">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1 }}>
          <input
            type="text"
            className="admin-busqueda-input"
            placeholder="Buscar plato por nombre, ingrediente o ID..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <select
            className="select-estado-mesa"
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            style={{ padding: '10px 14px' }}
          >
            <option value="todas">Todas las Categorías</option>
            {CATEGORIAS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <span className="admin-platos-conteo">
          Mostrando {platosFiltrados.length} de {lista.length} plato(s)
        </span>
      </div>

      {/* Mensajes de retroalimentación */}
      {mensaje && (
        <div className="admin-alerta admin-alerta-exito" role="status">
          <span>{mensaje}</span>
        </div>
      )}

      {error && (
        <div className="admin-alerta admin-alerta-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn-accion-tabla" onClick={cargarPlatos}>
            Reintentar
          </button>
        </div>
      )}

      {/* Tabla completa de platos */}
      <div className="admin-tabla-wrapper">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>Plato</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Preparación</th>
              <th>Especialidad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && lista.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-tabla-vacia">
                  Cargando catálogo de platos desde MySQL...
                </td>
              </tr>
            ) : platosFiltrados.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-tabla-vacia">
                  <strong className="admin-vacia-titulo">
                    No se encontraron platos para mostrar.
                  </strong>
                  <span>Haz clic en "+ Agregar Nuevo Plato" para registrar uno en MySQL.</span>
                </td>
              </tr>
            ) : (
              platosFiltrados.map((p) => {
                const esChef = Number(p.esespecialidad) === 1;
                return (
                  <tr key={p.idplato}>
                    <td>
                      <div className="admin-plato-celda">
                        <img
                          src={p.imagen}
                          alt={p.nombreplato}
                          className="admin-plato-mini"
                        />
                        <div>
                          <strong className="admin-texto-blanco">
                            {p.nombreplato}
                          </strong>
                          <div
                            className="admin-subtexto"
                            style={{
                              maxWidth: '290px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            {p.descripcion}
                          </div>
                          <div className="admin-subtexto-tenue">ID: #{p.idplato}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="admin-categoria-pill">
                        {obtenerLabelCategoria(p.categoria)}
                      </span>
                    </td>
                    <td className="admin-texto-dorado">
                      {formatearSoles(p.precio)}
                    </td>
                    <td>
                      <span className="admin-subtexto">{p.tiempopreparacion}</span>
                    </td>
                    <td>
                      {esChef ? (
                        <span className="admin-categoria-pill">
                          Especialidad del Chef
                        </span>
                      ) : (
                        <span className="admin-subtexto-tenue">Estándar</span>
                      )}
                    </td>
                    <td>
                      <select
                        value={Number(p.estadoplato)}
                        onChange={(e) =>
                          cambiarEstadoRapido(p, Number(e.target.value))
                        }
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
                          onClick={() => abrirModalEditar(p)}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn-accion-tabla eliminar"
                          onClick={() => manejarEliminar(p)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Crear / Editar Plato con todos los campos */}
      {modalAbierto && (
        <div className="admin-modal-crear" role="dialog" aria-modal="true">
          <div
            className="admin-modal-crear-card"
            style={{ maxHeight: '90vh', overflowY: 'auto' }}
          >
            <h3 className="admin-modal-titulo">
              {modoEdicion
                ? `Editar Plato #${formPlato.idplato}`
                : 'Agregar Nuevo Plato a la Carta'}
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
              <div>
                <label className="admin-form-label">Nombre del Plato</label>
                <input
                  type="text"
                  maxLength={150}
                  placeholder="Ej. Cuy Chactado Crocante"
                  value={formPlato.nombreplato}
                  onChange={(e) =>
                    setFormPlato({ ...formPlato, nombreplato: e.target.value })
                  }
                  required
                  className="admin-form-input"
                />
              </div>

              <div className="admin-form-grid-2">
                <div>
                  <label className="admin-form-label">Categoría de la Carta</label>
                  <select
                    value={formPlato.categoria}
                    onChange={(e) =>
                      setFormPlato({ ...formPlato, categoria: e.target.value })
                    }
                    className="admin-form-input"
                    required
                  >
                    {CATEGORIAS_SELECCIONABLES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="admin-form-label">Precio (S/.)</label>
                  <input
                    type="number"
                    step="0.50"
                    min="0"
                    placeholder="48.00"
                    value={formPlato.precio}
                    onChange={(e) =>
                      setFormPlato({ ...formPlato, precio: e.target.value })
                    }
                    required
                    className="admin-form-input"
                  />
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div>
                  <label className="admin-form-label">Tiempo de Preparación</label>
                  <input
                    type="text"
                    maxLength={50}
                    placeholder="Ej. 15-20 min"
                    value={formPlato.tiempopreparacion}
                    onChange={(e) =>
                      setFormPlato({
                        ...formPlato,
                        tiempopreparacion: e.target.value
                      })
                    }
                    required
                    className="admin-form-input"
                  />
                </div>

                <div>
                  <label className="admin-form-label">Estado del Plato</label>
                  <select
                    value={formPlato.estadoplato}
                    onChange={(e) =>
                      setFormPlato({
                        ...formPlato,
                        estadoplato: Number(e.target.value)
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
                <label className="admin-form-label">Descripción e Ingredientes</label>
                <textarea
                  rows={3}
                  placeholder="Describe los ingredientes, cocción y acompañamiento..."
                  value={formPlato.descripcion}
                  onChange={(e) =>
                    setFormPlato({ ...formPlato, descripcion: e.target.value })
                  }
                  required
                  className="admin-form-input"
                  style={{ fontFamily: 'inherit', resize: 'vertical' }}
                />
              </div>

              <div>
                <label className="admin-form-label">
                  Imagen del Plato (URL o Archivo Local)
                </label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px' }}>
                  {formPlato.imagen && (
                    <img
                      src={formPlato.imagen}
                      alt="Vista previa"
                      className="admin-plato-mini"
                    />
                  )}
                  <input
                    type="text"
                    placeholder="https://... o selecciona una imagen abajo"
                    value={formPlato.imagen}
                    onChange={(e) =>
                      setFormPlato({ ...formPlato, imagen: e.target.value })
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

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#D4AF37',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <input
                  type="checkbox"
                  checked={formPlato.esespecialidad}
                  onChange={(e) =>
                    setFormPlato({
                      ...formPlato,
                      esespecialidad: e.target.checked
                    })
                  }
                />
                <span>Destacar como Especialidad del Chef</span>
              </label>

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
                      : 'Registrar Plato'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
