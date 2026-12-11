import React, { useState, useEffect } from 'react';
import {
  obtenerPerfilCliente,
  guardarPerfilCliente,
  obtenerReservasCliente,
  cancelarReservaCliente,
  OPCIONES_RESTRICCIONES,
  OPCIONES_ZONAS_FAVORITAS
} from '../../data/clienteData';
import { formatearSoles } from '../../data/mesasData';
import TicketQRModal from './TicketQRModal';
import './MiCuenta.css';

/**
 * Módulo de Perfil del Cliente ("Mi Cuenta"):
 * - Modo oscuro con acentos dorados.
 * - Navegación lateral por 4 pestañas: Mis Reservas, Mis Datos, Preferencias Gastronómicas, Seguridad.
 * - Próximas Reservas (con tarjeta, código, estado 🟢 Confirmada, botón Descargar Ticket QR, botón Cancelar Reserva).
 * - Historial de Visitas pasadas.
 * - Formulario para actualizar Nombre, Teléfono, Correo y DNI (deshabilitado).
 * - Checkboxes para alergias/restricciones y selección de zona favorita.
 * - Formulario de cambio de contraseña.
 * - Botones limpios exclusivamente con texto, sin iconos.
 */
export default function MiCuentaModal({
  abierto,
  onCerrar,
  pestañaInicial = 'reservas',
  onAbrirReservaNueva
}) {
  const [pestañaActiva, setPestañaActiva] = useState(pestañaInicial);

  // Estados de datos del cliente
  const [perfil, setPerfil] = useState(() => obtenerPerfilCliente());
  const [reservasCliente, setReservasCliente] = useState(() => obtenerReservasCliente());

  // Estados de formularios
  const [formDatos, setFormDatos] = useState({
    nombre: perfil.nombre || '',
    telefono: perfil.telefono || '',
    email: perfil.email || '',
    dni: perfil.dni || ''
  });

  const [preferencias, setPreferencias] = useState({
    alergias: perfil.alergias || [],
    zonaFavorita: perfil.zonaFavorita || 'salon',
    preferenciasNotas: perfil.preferenciasNotas || ''
  });

  const [formSeguridad, setFormSeguridad] = useState({
    passwordActual: '',
    passwordNuevo: '',
    passwordConfirmacion: ''
  });

  // Mensajes de retroalimentación
  const [mensajeExito, setMensajeExito] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  // Estado para el modal de Ticket QR
  const [reservaParaTicket, setReservaParaTicket] = useState(null);

  // Sincronizar datos cada vez que se abra o cambie pestaña
  useEffect(() => {
    if (abierto) {
      const p = obtenerPerfilCliente();
      setPerfil(p);
      setFormDatos({
        nombre: p.nombre || '',
        telefono: p.telefono || '',
        email: p.email || '',
        dni: p.dni || ''
      });
      setPreferencias({
        alergias: p.alergias || [],
        zonaFavorita: p.zonaFavorita || 'salon',
        preferenciasNotas: p.preferenciasNotas || ''
      });
      setReservasCliente(obtenerReservasCliente());
      setMensajeExito('');
      setMensajeError('');
    }
  }, [abierto]);

  useEffect(() => {
    if (pestañaInicial) {
      setPestañaActiva(pestañaInicial);
    }
  }, [pestañaInicial]);

  // Escuchar eventos globales de actualización
  useEffect(() => {
    const handleActualizacion = () => {
      setReservasCliente(obtenerReservasCliente());
      setPerfil(obtenerPerfilCliente());
    };
    window.addEventListener('cliente_actualizado', handleActualizacion);
    window.addEventListener('sistema_actualizado', handleActualizacion);
    return () => {
      window.removeEventListener('cliente_actualizado', handleActualizacion);
      window.removeEventListener('sistema_actualizado', handleActualizacion);
    };
  }, []);

  if (!abierto) return null;

  // Manejar guardado de Mis Datos
  const manejarGuardarDatos = (e) => {
    e.preventDefault();
    setMensajeExito('');
    setMensajeError('');

    if (!formDatos.nombre.trim()) {
      setMensajeError('El nombre completo es obligatorio.');
      return;
    }
    if (!formDatos.email.trim() || !formDatos.email.includes('@')) {
      setMensajeError('Por favor ingresa un correo electrónico válido.');
      return;
    }
    if (!formDatos.telefono.trim()) {
      setMensajeError('Por favor ingresa un número de teléfono de contacto.');
      return;
    }

    const perfilActualizado = {
      ...perfil,
      nombre: formDatos.nombre.trim(),
      telefono: formDatos.telefono.trim(),
      email: formDatos.email.trim()
    };

    guardarPerfilCliente(perfilActualizado);
    setPerfil(perfilActualizado);
    setMensajeExito('Tus datos personales han sido actualizados con éxito.');

    setTimeout(() => {
      setMensajeExito('');
    }, 4000);
  };

  // Manejar alternancia de alergias
  const toggleAlergia = (alergiaId) => {
    setPreferencias((prev) => {
      const existe = prev.alergias.includes(alergiaId);
      const nuevasAlergias = existe
        ? prev.alergias.filter((a) => a !== alergiaId)
        : [...prev.alergias, alergiaId];
      return { ...prev, alergias: nuevasAlergias };
    });
  };

  // Manejar guardado de Preferencias Gastronómicas
  const manejarGuardarPreferencias = (e) => {
    e.preventDefault();
    setMensajeExito('');
    setMensajeError('');

    const perfilActualizado = {
      ...perfil,
      alergias: preferencias.alergias,
      zonaFavorita: preferencias.zonaFavorita,
      preferenciasNotas: preferencias.preferenciasNotas
    };

    guardarPerfilCliente(perfilActualizado);
    setPerfil(perfilActualizado);
    setMensajeExito('Preferencias gastronómicas guardadas. Nuestro chef y equipo las considerarán en tu próxima visita.');

    setTimeout(() => {
      setMensajeExito('');
    }, 4000);
  };

  // Manejar cambio de contraseña
  const manejarCambiarPassword = (e) => {
    e.preventDefault();
    setMensajeExito('');
    setMensajeError('');

    if (!formSeguridad.passwordActual) {
      setMensajeError('Debes ingresar tu contraseña actual.');
      return;
    }
    if (formSeguridad.passwordNuevo.length < 6) {
      setMensajeError('La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (formSeguridad.passwordNuevo !== formSeguridad.passwordConfirmacion) {
      setMensajeError('La nueva contraseña y la confirmación no coinciden.');
      return;
    }

    // Simulación exitosa
    setMensajeExito('Contraseña actualizada correctamente.');
    setFormSeguridad({
      passwordActual: '',
      passwordNuevo: '',
      passwordConfirmacion: ''
    });

    setTimeout(() => {
      setMensajeExito('');
    }, 4000);
  };

  // Cancelar reserva
  const manejarCancelarReserva = (codigo) => {
    const confirmacion = window.confirm(
      `¿Estás seguro de que deseas cancelar la reserva ${codigo}? El adelanto quedará como saldo a favor para tu próxima visita.`
    );
    if (confirmacion) {
      const nuevoEstado = cancelarReservaCliente(codigo);
      if (nuevoEstado) {
        setReservasCliente(nuevoEstado);
        setMensajeExito(`La reserva ${codigo} ha sido cancelada.`);
        setTimeout(() => setMensajeExito(''), 4000);
      }
    }
  };

  return (
    <div className="perfil-modal-overlay" role="dialog" aria-modal="true">
      <div className="perfil-modal-contenedor">
        {/* Botón cerrar modal */}
        <button
          type="button"
          className="perfil-btn-cerrar"
          onClick={onCerrar}
          aria-label="Cerrar Mi Cuenta"
        >
          ✕
        </button>

        {/* Encabezado del Perfil */}
        <div className="perfil-cabecera">
          <div className="perfil-avatar-circulo">
            {perfil.nombre
              .split(' ')
              .map((n) => n[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </div>
          <div className="perfil-cabecera-info">
            <h2 className="perfil-cabecera-nombre">{perfil.nombre}</h2>
            <div className="perfil-cabecera-badges">
              <span className="perfil-badge-club">{perfil.nivelClub || 'Miembro Gourmet'}</span>
              <span className="perfil-badge-dni">DNI {perfil.dni}</span>
              <span className="perfil-badge-visitas">
                {reservasCliente.historial.length + reservasCliente.proximas.length} reservas registradas
              </span>
            </div>
          </div>
        </div>

        {/* Mensajes de Alerta */}
        {mensajeExito && (
          <div className="perfil-alerta-exito">
            <span>{mensajeExito}</span>
          </div>
        )}
        {mensajeError && (
          <div className="perfil-alerta-error">
            <span>{mensajeError}</span>
          </div>
        )}

        {/* Cuerpo Principal: Sidebar de Pestañas + Área de Contenido */}
        <div className="perfil-cuerpo-layout">
          {/* Navegación por pestañas (Sidebar) */}
          <nav className="perfil-sidebar-tabs">
            <button
              type="button"
              className={`perfil-tab-btn ${pestañaActiva === 'reservas' ? 'activo' : ''}`}
              onClick={() => {
                setPestañaActiva('reservas');
                setMensajeExito('');
                setMensajeError('');
              }}
            >
              Mis Reservas
            </button>

            <button
              type="button"
              className={`perfil-tab-btn ${pestañaActiva === 'datos' ? 'activo' : ''}`}
              onClick={() => {
                setPestañaActiva('datos');
                setMensajeExito('');
                setMensajeError('');
              }}
            >
              Mis Datos
            </button>

            <button
              type="button"
              className={`perfil-tab-btn ${pestañaActiva === 'preferencias' ? 'activo' : ''}`}
              onClick={() => {
                setPestañaActiva('preferencias');
                setMensajeExito('');
                setMensajeError('');
              }}
            >
              Preferencias Gastronómicas
            </button>

            <button
              type="button"
              className={`perfil-tab-btn ${pestañaActiva === 'seguridad' ? 'activo' : ''}`}
              onClick={() => {
                setPestañaActiva('seguridad');
                setMensajeExito('');
                setMensajeError('');
              }}
            >
              Seguridad
            </button>
          </nav>

          {/* Área de Contenido según pestaña activa */}
          <div className="perfil-contenido-panel">
            {/* PESTAÑA 1: MIS RESERVAS */}
            {pestañaActiva === 'reservas' && (
              <div className="perfil-tab-seccion">
                {/* 1.1 Próximas Reservas */}
                <div className="perfil-seccion-bloque">
                  <div className="perfil-seccion-header">
                    <div>
                      <h3 className="perfil-seccion-titulo">Próximas Reservas</h3>
                      <p className="perfil-seccion-sub">Tus mesas reservadas y confirmadas en tiempo real</p>
                    </div>
                    {onAbrirReservaNueva && (
                      <button
                        type="button"
                        className="perfil-btn-reservar-nueva"
                        onClick={() => {
                          onCerrar();
                          onAbrirReservaNueva();
                        }}
                      >
                        Nueva Reserva
                      </button>
                    )}
                  </div>

                  {reservasCliente.proximas.length === 0 ? (
                    <div className="perfil-vacio-tarjeta">
                      <p className="perfil-vacio-texto">No tienes reservas activas en este momento.</p>
                      {onAbrirReservaNueva && (
                        <button
                          type="button"
                          className="perfil-btn-accion-secundaria"
                          onClick={() => {
                            onCerrar();
                            onAbrirReservaNueva();
                          }}
                        >
                          Reservar una Mesa Ahora
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="perfil-reservas-lista">
                      {reservasCliente.proximas.map((res) => (
                        <div key={res.codigo} className="perfil-reserva-tarjeta">
                          <div className="reserva-tarjeta-header">
                            <div className="reserva-codigo-bloque">
                              <span className="reserva-codigo">{res.codigo}</span>
                              <span className="reserva-estado-badge">🟢 Confirmada</span>
                            </div>
                            <span className="reserva-adelanto-pill">
                              Adelanto: {formatearSoles(res.montoAdelanto || 30)}
                            </span>
                          </div>

                          <div className="reserva-detalles-grilla">
                            <div className="reserva-item-dato">
                              <span className="reserva-lbl">Fecha</span>
                              <span className="reserva-val">{res.fecha}</span>
                            </div>
                            <div className="reserva-item-dato">
                              <span className="reserva-lbl">Hora</span>
                              <span className="reserva-val">{res.hora} hrs</span>
                            </div>
                            <div className="reserva-item-dato">
                              <span className="reserva-lbl">Mesa y Zona</span>
                              <span className="reserva-val">
                                {res.mesaNombre} ({res.zonaNombre})
                              </span>
                            </div>
                            <div className="reserva-item-dato">
                              <span className="reserva-lbl">Comensales</span>
                              <span className="reserva-val">{res.comensales} comensales</span>
                            </div>
                          </div>

                          {res.notas && (
                            <div className="reserva-notas-fila">
                              <span className="reserva-lbl">Notas del pedido:</span>
                              <span className="reserva-val-nota">{res.notas}</span>
                            </div>
                          )}

                          {/* Botones de acción: Descargar Ticket QR y Cancelar Reserva (Sin Iconos) */}
                          <div className="reserva-acciones-fila">
                            <button
                              type="button"
                              className="btn-ticket-qr"
                              onClick={() => setReservaParaTicket(res)}
                            >
                              Descargar Ticket QR
                            </button>
                            <button
                              type="button"
                              className="btn-cancelar-reserva"
                              onClick={() => manejarCancelarReserva(res.codigo)}
                            >
                              Cancelar Reserva
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 1.2 Historial de Visitas Pasadas */}
                <div className="perfil-seccion-bloque" style={{ marginTop: '36px' }}>
                  <h3 className="perfil-seccion-titulo">Historial de Visitas</h3>
                  <p className="perfil-seccion-sub">Experiencias gastronómicas anteriores disfrutadas en Pasajista</p>

                  <div className="perfil-historial-tabla-contenedor">
                    <table className="perfil-historial-tabla">
                      <thead>
                        <tr>
                          <th>Código</th>
                          <th>Fecha y Hora</th>
                          <th>Mesa</th>
                          <th>Comensales</th>
                          <th>Consumo</th>
                          <th>Estado</th>
                          <th>Tu Experiencia</th>
                        </tr>
                      </thead>
                      <tbody>
                        {reservasCliente.historial.map((hist) => (
                          <tr key={hist.codigo}>
                            <td className="historial-codigo">{hist.codigo}</td>
                            <td>
                              <strong>{hist.fecha}</strong>
                              <br />
                              <small style={{ color: '#8B8E99' }}>{hist.hora} hrs</small>
                            </td>
                            <td>
                              {hist.mesaNombre}
                              <br />
                              <small style={{ color: '#D4AF37' }}>{hist.zonaNombre}</small>
                            </td>
                            <td>{hist.comensales} pers.</td>
                            <td className="historial-consumo">
                              {hist.totalConsumo ? formatearSoles(hist.totalConsumo) : 'S/ --'}
                            </td>
                            <td>
                              <span
                                className={`historial-estado-pill ${
                                  hist.estado === 'Completada' ? 'completada' : 'cancelada'
                                }`}
                              >
                                {hist.estado}
                              </span>
                            </td>
                            <td className="historial-comentario">
                              {hist.comentario || 'Visita finalizada con satisfacción.'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* PESTAÑA 2: MIS DATOS */}
            {pestañaActiva === 'datos' && (
              <div className="perfil-tab-seccion">
                <div className="perfil-seccion-header">
                  <div>
                    <h3 className="perfil-seccion-titulo">Mis Datos Personales</h3>
                    <p className="perfil-seccion-sub">
                      Actualiza tu información de contacto para gestionar tus reservas en línea
                    </p>
                  </div>
                </div>

                <form className="perfil-formulario" onSubmit={manejarGuardarDatos}>
                  <div className="perfil-formulario-grilla">
                    <div className="perfil-campo">
                      <label className="perfil-label">Nombres y Apellidos</label>
                      <input
                        type="text"
                        className="perfil-input"
                        value={formDatos.nombre}
                        onChange={(e) => setFormDatos({ ...formDatos, nombre: e.target.value })}
                        placeholder="Ej. Carlos Mendoza Ríos"
                        required
                      />
                    </div>

                    <div className="perfil-campo">
                      <label className="perfil-label">Número de Teléfono / WhatsApp</label>
                      <input
                        type="tel"
                        className="perfil-input"
                        value={formDatos.telefono}
                        onChange={(e) => setFormDatos({ ...formDatos, telefono: e.target.value })}
                        placeholder="Ej. 987654321"
                        required
                      />
                    </div>

                    <div className="perfil-campo">
                      <label className="perfil-label">Correo Electrónico</label>
                      <input
                        type="email"
                        className="perfil-input"
                        value={formDatos.email}
                        onChange={(e) => setFormDatos({ ...formDatos, email: e.target.value })}
                        placeholder="carlos.mendoza@ejemplo.com"
                        required
                      />
                    </div>

                    <div className="perfil-campo">
                      <label className="perfil-label">
                        DNI (Identificación Oficial)
                        <span className="perfil-label-badge-bloqueado">Verificado</span>
                      </label>
                      <input
                        type="text"
                        className="perfil-input perfil-input-deshabilitado"
                        value={formDatos.dni}
                        disabled
                        readOnly
                      />
                      <small className="perfil-ayuda-texto">
                        El DNI está verificado y vinculado con tu cuenta. No puede modificarse directamente.
                      </small>
                    </div>
                  </div>

                  <div className="perfil-form-acciones">
                    <button type="submit" className="perfil-btn-guardar">
                      Guardar Cambios
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* PESTAÑA 3: PREFERENCIAS GASTRONÓMICAS */}
            {pestañaActiva === 'preferencias' && (
              <div className="perfil-tab-seccion">
                <div className="perfil-seccion-header">
                  <div>
                    <h3 className="perfil-seccion-titulo">Preferencias Gastronómicas</h3>
                    <p className="perfil-seccion-sub">
                      Personaliza tu experiencia culinaria: alergias, restricciones y zona predilecta
                    </p>
                  </div>
                </div>

                <form className="perfil-formulario" onSubmit={manejarGuardarPreferencias}>
                  {/* Alergias y Restricciones */}
                  <div className="perfil-preferencias-grupo">
                    <h4 className="perfil-subtitulo-bloque">Alergias o Restricciones Alimentarias</h4>
                    <p className="perfil-ayuda-bloque">
                      Selecciona todas las que apliquen para que la cocina prepare tus platillos bajo estrictos protocolos.
                    </p>

                    <div className="perfil-checkbox-grilla">
                      {OPCIONES_RESTRICCIONES.map((opc) => {
                        const seleccionada = preferencias.alergias.includes(opc.id);
                        return (
                          <label
                            key={opc.id}
                            className={`perfil-checkbox-tarjeta ${seleccionada ? 'seleccionada' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={seleccionada}
                              onChange={() => toggleAlergia(opc.id)}
                              className="perfil-checkbox-input"
                            />
                            <span className="perfil-checkbox-label">{opc.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Zona Favorita del Restaurante */}
                  <div className="perfil-preferencias-grupo" style={{ marginTop: '24px' }}>
                    <h4 className="perfil-subtitulo-bloque">Zona Favorita del Restaurante</h4>
                    <p className="perfil-ayuda-bloque">
                      Ubicación sugerida por defecto al reservar tu mesa en Pasajista.
                    </p>

                    <div className="perfil-zonas-grilla">
                      {OPCIONES_ZONAS_FAVORITAS.map((zona) => {
                        const esFavorita = preferencias.zonaFavorita === zona.id;
                        return (
                          <div
                            key={zona.id}
                            className={`perfil-zona-tarjeta ${esFavorita ? 'activa' : ''}`}
                            onClick={() => setPreferencias({ ...preferencias, zonaFavorita: zona.id })}
                          >
                            <div className="perfil-zona-header">
                              <span className="perfil-zona-radio">{esFavorita ? '●' : '○'}</span>
                              <span className="perfil-zona-nombre">{zona.nombre}</span>
                            </div>
                            <p className="perfil-zona-desc">{zona.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notas Adicionales */}
                  <div className="perfil-campo" style={{ marginTop: '24px' }}>
                    <label className="perfil-label">Indicaciones especiales para el servicio</label>
                    <textarea
                      rows="3"
                      className="perfil-textarea"
                      placeholder="Ej. Preferencia por mesas cerca a ventanas panorámicas, copas de vino enfriadas..."
                      value={preferencias.preferenciasNotas}
                      onChange={(e) =>
                        setPreferencias({ ...preferencias, preferenciasNotas: e.target.value })
                      }
                    />
                  </div>

                  <div className="perfil-form-acciones">
                    <button type="submit" className="perfil-btn-guardar">
                      Guardar Preferencias
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* PESTAÑA 4: SEGURIDAD */}
            {pestañaActiva === 'seguridad' && (
              <div className="perfil-tab-seccion">
                <div className="perfil-seccion-header">
                  <div>
                    <h3 className="perfil-seccion-titulo">Seguridad de la Cuenta</h3>
                    <p className="perfil-seccion-sub">
                      Actualiza tu contraseña para mantener protegida tu información y reservas
                    </p>
                  </div>
                </div>

                <form className="perfil-formulario" onSubmit={manejarCambiarPassword}>
                  <div className="perfil-formulario-grilla" style={{ maxWidth: '480px' }}>
                    <div className="perfil-campo">
                      <label className="perfil-label">Contraseña Actual</label>
                      <input
                        type="password"
                        className="perfil-input"
                        placeholder="••••••••"
                        value={formSeguridad.passwordActual}
                        onChange={(e) =>
                          setFormSeguridad({ ...formSeguridad, passwordActual: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="perfil-campo">
                      <label className="perfil-label">Nueva Contraseña</label>
                      <input
                        type="password"
                        className="perfil-input"
                        placeholder="Mínimo 6 caracteres"
                        value={formSeguridad.passwordNuevo}
                        onChange={(e) =>
                          setFormSeguridad({ ...formSeguridad, passwordNuevo: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="perfil-campo">
                      <label className="perfil-label">Confirmar Nueva Contraseña</label>
                      <input
                        type="password"
                        className="perfil-input"
                        placeholder="Repite la nueva contraseña"
                        value={formSeguridad.passwordConfirmacion}
                        onChange={(e) =>
                          setFormSeguridad({
                            ...formSeguridad,
                            passwordConfirmacion: e.target.value
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="perfil-form-acciones">
                    <button type="submit" className="perfil-btn-guardar">
                      Actualizar Contraseña
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal secundario: Comprobante QR para descargar/imprimir */}
      {reservaParaTicket && (
        <TicketQRModal
          reserva={reservaParaTicket}
          cliente={perfil}
          onCerrar={() => setReservaParaTicket(null)}
        />
      )}
    </div>
  );
}

