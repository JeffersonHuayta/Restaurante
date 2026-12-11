import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LOGO_RESTAURANTE,
  NOMBRE_RESTAURANTE,
  CLIENTES_FRECUENTES_DNI,
  formatearSoles,
  obtenerFechaLocalISO
} from '../../data/mesasData';
import {
  listarMesasApi,
  bloquearMesaTemporalApi,
  latidoBloqueoMesaApi,
  liberarMesaBloqueoApi,
  liberarMesaSalidaInmediata,
  leerBloqueosLocales,
  obtenerTokenSesionReserva
} from '../../services/mesasApi';
import { listarReservasApi, guardarReservaApi } from '../../services/reservasApi';
import { MESAS_LOADING, SET_MESAS, UPDATE_MESA, MESAS_ERROR } from '../../Reducers/mesasReducer';
import { SET_RESERVAS, ADD_RESERVA } from '../../Reducers/reservasReducer';
import { IconoYape, IconoPlin, IconoVisa, IconoMastercard } from '../Common/IconosOficiales';
import Paso1DisponibilidadMesas from './Paso1DisponibilidadMesas';
import Paso4ConfirmacionResumen from './Paso4ConfirmacionResumen';
import './ReservaModal.css';

const TIEMPO_RETENCION = 600; // 10 minutos (600 segundos)

const formatearReloj = (seg) => {
  const s = Math.max(0, Number(seg) || 0);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
};

/**
 * Página de Reservas (/reservas) simplificada a pocos clics:
 * - Paso 1: Elegir Fecha, Personas, Hora y Mesa en 1 clic.
 * - Paso 2: Completar Datos y Método de Pago en una sola vista con Cuenta Regresiva
 *   y Bloqueo Temporal activo en tiempo real para otros clientes.
 * - Paso 3: Voucher Digital confirmado (#RES-XXXX).
 */
export default function ReservaModal({ usuarioActual }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const listaMesasDb = useSelector((state) => state.mesas.lista);
  const listaReservasDb = useSelector((state) => state.reservas.lista);
  const platoSugerido = location.state?.plato;

  // Pasos rápidos: 1 (Mesa) | 2 (Datos + Pago) | 3 (Confirmación)
  const [pasoActual, setPasoActual] = useState(1);

  const hoyStr = obtenerFechaLocalISO(0);
  const [fecha, setFecha] = useState(hoyStr);
  const [hora, setHora] = useState('13:00');
  const [comensales, setComensales] = useState(2);

  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);
  const bloqueoActivoIdRef = useRef(null);
  const [segundosRestantes, setSegundosRestantes] = useState(TIEMPO_RETENCION);
  const [temporizadorActivo, setTemporizadorActivo] = useState(false);
  const [tiempoExpirado, setTiempoExpirado] = useState(false);
  const [relojTick, setRelojTick] = useState(() => Math.floor(Date.now() / 1000));
  const [avisoBloqueo, setAvisoBloqueo] = useState('');

  // Datos esenciales del cliente + pago rápido en una sola vista
  const [datosCliente, setDatosCliente] = useState({
    nombre: usuarioActual ? usuarioActual.nombre || '' : '',
    telefono: usuarioActual ? usuarioActual.telefono || '' : '',
    email: usuarioActual ? usuarioActual.email || '' : '',
    dni: usuarioActual ? usuarioActual.dni || '' : '',
    notasAdicionales: platoSugerido ? `Plato sugerido: ${platoSugerido.nombre}` : ''
  });
  const [metodoPago, setMetodoPago] = useState('yape');
  const [codigoOperacion, setCodigoOperacion] = useState('');
  const [guardandoReserva, setGuardandoReserva] = useState(false);
  const [reservaConfirmada, setReservaConfirmada] = useState(null);

  const miToken = useMemo(() => obtenerTokenSesionReserva(), []);

  // Cargar mesas y reservas desde MySQL
  const refrescarDisponibilidad = useCallback(() => {
    listarMesasApi()
      .then((data) => dispatch({ type: SET_MESAS, payload: data }))
      .catch(() => {});
    listarReservasApi()
      .then((data) => dispatch({ type: SET_RESERVAS, payload: data }))
      .catch(() => {});
  }, [dispatch]);

  useEffect(() => {
    dispatch({ type: MESAS_LOADING, payload: true });
    listarMesasApi()
      .then((data) => dispatch({ type: SET_MESAS, payload: data }))
      .catch((err) => dispatch({ type: MESAS_ERROR, payload: err.message }));
    listarReservasApi()
      .then((data) => dispatch({ type: SET_RESERVAS, payload: data }))
      .catch(() => {});
  }, [dispatch]);

  // Refresco periódico en Paso 1 para ver bloqueos temporales de otros clientes en vivo
  useEffect(() => {
    if (pasoActual !== 1) return undefined;

    const poll = setInterval(refrescarDisponibilidad, 5000);
    const tick = setInterval(() => setRelojTick(Math.floor(Date.now() / 1000)), 1000);
    const onStorage = () => setRelojTick(Math.floor(Date.now() / 1000));

    window.addEventListener('storage', onStorage);
    window.addEventListener('bloqueo_mesa_actualizado', onStorage);

    return () => {
      clearInterval(poll);
      clearInterval(tick);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('bloqueo_mesa_actualizado', onStorage);
    };
  }, [pasoActual, refrescarDisponibilidad]);

  // Autocompletar si el usuario inicia sesión o escribe un DNI frecuente de 8 dígitos
  useEffect(() => {
    if (usuarioActual) {
      setDatosCliente((prev) => ({
        ...prev,
        nombre: usuarioActual.nombre || prev.nombre,
        email: usuarioActual.email || prev.email,
        telefono: usuarioActual.telefono || prev.telefono,
        dni: usuarioActual.dni || prev.dni
      }));
    }
  }, [usuarioActual]);

  const manejarCambioDni = (valor) => {
    const limpio = valor.replace(/\D/g, '').slice(0, 8);
    const frecuente = CLIENTES_FRECUENTES_DNI[limpio];
    if (frecuente) {
      setDatosCliente((prev) => ({
        ...prev,
        dni: limpio,
        nombre: frecuente.nombreCompleto,
        telefono: frecuente.telefono,
        email: frecuente.email
      }));
    } else {
      setDatosCliente((prev) => ({ ...prev, dni: limpio }));
    }
  };

  // Calcular disponibilidad combinando reservas confirmadas + bloqueos temporales en curso
  const mesasFiltradasPorHorario = useMemo(() => {
    if (!fecha || !hora) return [];
    const bloqueosLocales = leerBloqueosLocales();
    const ahoraSeg = relojTick;

    return listaMesasDb
      .filter((mesa) => Number(mesa.estadogeneral) === 1)
      .map((mesa) => {
        if (mesa.estado !== 'disponible') {
          return mesa;
        }

        const reservadaEnHorario = listaReservasDb.some(
          (r) =>
            r.estado !== 'Cancelada' &&
            r.fecha === fecha &&
            r.hora === hora &&
            (r.idmesa === mesa.idmesa || r.mesaId === mesa.id || r.mesa === mesa.nombre)
        );

        if (reservadaEnHorario) {
          return { ...mesa, estado: 'ocupada' };
        }

        // Verificar bloqueo temporal en MySQL o en otra pestaña del navegador
        const claveLocal = `${mesa.idmesa}_${fecha}_${hora}`;
        const blLocal = bloqueosLocales[claveLocal];
        const segLocal = blLocal && blLocal.expira > ahoraSeg ? blLocal.expira - ahoraSeg : 0;
        const tokenBloqueo = mesa.bloqueo_token || (blLocal ? blLocal.token : null);

        const bloqueadaEnServidor =
          mesa.segundos_bloqueo > 0 &&
          mesa.bloqueo_fecha === fecha &&
          mesa.bloqueo_hora === hora;

        const segRestantes = bloqueadaEnServidor
          ? mesa.segundos_bloqueo
          : segLocal;

        if (segRestantes > 0 && tokenBloqueo !== miToken) {
          return {
            ...mesa,
            estado: 'bloqueo_temporal',
            segundosRestantesBloqueo: segRestantes
          };
        }

        return { ...mesa, estado: 'disponible' };
      });
  }, [listaMesasDb, listaReservasDb, fecha, hora, relojTick, miToken]);

  // Liberación automática inmediata si el cliente cierra la pestaña, recarga o sale de /reservas
  useEffect(() => {
    const liberarAlSalir = () => {
      if (bloqueoActivoIdRef.current) {
        const idLiberar = bloqueoActivoIdRef.current;
        bloqueoActivoIdRef.current = null;
        liberarMesaSalidaInmediata(idLiberar);
      }
    };

    window.addEventListener('pagehide', liberarAlSalir);
    window.addEventListener('beforeunload', liberarAlSalir);

    return () => {
      window.removeEventListener('pagehide', liberarAlSalir);
      window.removeEventListener('beforeunload', liberarAlSalir);
      liberarAlSalir();
    };
  }, []);

  // Latido (heartbeat) cada 4s mientras el cliente está en el Paso 2 (no se congela en pestañas en 2do plano)
  useEffect(() => {
    if (!temporizadorActivo || pasoActual !== 2 || !mesaSeleccionada?.idmesa) {
      return undefined;
    }

    const idActual = mesaSeleccionada.idmesa;
    const enviarLatido = () => {
      latidoBloqueoMesaApi(idActual);
    };

    let worker = null;
    let workerUrl = null;
    let intervaloFallback = null;

    try {
      const blob = new Blob(['setInterval(function(){ postMessage(1); }, 4000);'], {
        type: 'application/javascript'
      });
      workerUrl = URL.createObjectURL(blob);
      worker = new Worker(workerUrl);
      worker.onmessage = enviarLatido;
    } catch {
      intervaloFallback = setInterval(enviarLatido, 4000);
    }

    return () => {
      if (worker) worker.terminate();
      if (workerUrl) URL.revokeObjectURL(workerUrl);
      if (intervaloFallback) clearInterval(intervaloFallback);
    };
  }, [temporizadorActivo, pasoActual, mesaSeleccionada]);

  // Cuenta regresiva activa durante el Paso 2
  useEffect(() => {
    if (!temporizadorActivo || pasoActual !== 2) return undefined;

    if (segundosRestantes <= 0) {
      setTemporizadorActivo(false);
      setTiempoExpirado(true);
      if (mesaSeleccionada?.idmesa) {
        bloqueoActivoIdRef.current = null;
        liberarMesaBloqueoApi(mesaSeleccionada.idmesa, { forzar: true });
      }
      return undefined;
    }

    const intervalo = setInterval(() => {
      setSegundosRestantes((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [temporizadorActivo, segundosRestantes, pasoActual, mesaSeleccionada]);

  // Seleccionar mesa -> activar Bloqueo Temporal en MySQL e ir directo al Paso 2 rápido
  const manejarSeleccionarMesa = async (mesa) => {
    setAvisoBloqueo('');
    try {
      if (mesa.idmesa) {
        const res = await bloquearMesaTemporalApi(mesa.idmesa, {
          fecha,
          hora,
          duracion: TIEMPO_RETENCION
        });
        bloqueoActivoIdRef.current = mesa.idmesa;
        if (res?.data) {
          dispatch({ type: UPDATE_MESA, payload: res.data });
        }
      }
      setMesaSeleccionada(mesa);
      setSegundosRestantes(TIEMPO_RETENCION);
      setTiempoExpirado(false);
      setTemporizadorActivo(true);
      setPasoActual(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setAvisoBloqueo(err.message);
      refrescarDisponibilidad();
    }
  };

  // Volver al Paso 1 liberando inmediatamente el bloqueo temporal de la mesa
  const manejarVolverAPaso1 = async () => {
    setTemporizadorActivo(false);
    setTiempoExpirado(false);
    const idLiberar = bloqueoActivoIdRef.current || mesaSeleccionada?.idmesa;
    bloqueoActivoIdRef.current = null;
    if (idLiberar) {
      const res = await liberarMesaBloqueoApi(idLiberar, { forzar: true });
      if (res?.data) {
        dispatch({ type: UPDATE_MESA, payload: res.data });
      }
    }
    setMesaSeleccionada(null);
    setPasoActual(1);
    refrescarDisponibilidad();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancelar y salir del protocolo de reserva liberando la mesa al instante
  const manejarCancelarReserva = async () => {
    setTemporizadorActivo(false);
    setTiempoExpirado(false);
    const idLiberar = bloqueoActivoIdRef.current || mesaSeleccionada?.idmesa;
    bloqueoActivoIdRef.current = null;
    if (idLiberar) {
      await liberarMesaBloqueoApi(idLiberar, { forzar: true });
    }
    setMesaSeleccionada(null);
    navigate('/');
  };

  // Confirmar reserva en 1 clic -> guardar en MySQL, liberar bloqueo temporal y mostrar Voucher
  const manejarConfirmarReservaRapida = async (e) => {
    e.preventDefault();
    if (!mesaSeleccionada) return;

    if (!datosCliente.nombre.trim() || !datosCliente.telefono.trim()) {
      alert('Por favor completa tu nombre y teléfono de contacto.');
      return;
    }

    setGuardandoReserva(true);
    setTemporizadorActivo(false);

    const codigoGenerado = `#RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const montoAdelanto = Number(mesaSeleccionada.precioAdelanto || 30);
    const comprobante =
      codigoOperacion.trim() || `OP-${Math.floor(100000 + Math.random() * 900000)}`;

    const datosPago = {
      modalidad: 'adelanto',
      monto: montoAdelanto,
      montoAdelanto,
      metodo: metodoPago,
      codigoOperacion: comprobante,
      comprobante
    };

    try {
      const res = await guardarReservaApi({
        codigo: codigoGenerado,
        nombre: datosCliente.nombre.trim(),
        telefono: datosCliente.telefono.trim(),
        email: datosCliente.email.trim() || 'cliente@pasajista.pe',
        dni: datosCliente.dni || '',
        idmesa: mesaSeleccionada.idmesa || null,
        mesaId: mesaSeleccionada.id,
        mesa: mesaSeleccionada.nombre,
        zonaNombre: mesaSeleccionada.zonaNombre,
        fecha,
        hora,
        comensales,
        notasAdicionales: datosCliente.notasAdicionales.trim() || 'Sin notas adicionales',
        monto: montoAdelanto,
        metodo: metodoPago.toUpperCase(),
        codigoOperacion: comprobante,
        estado: 'Confirmada'
      });

      if (res && res.data) {
        dispatch({ type: ADD_RESERVA, payload: res.data });
      }

      if (mesaSeleccionada.idmesa) {
        bloqueoActivoIdRef.current = null;
        await liberarMesaBloqueoApi(mesaSeleccionada.idmesa, { forzar: true });
      }
    } catch (err) {
      console.error('Error al registrar reserva en MySQL:', err);
    } finally {
      setGuardandoReserva(false);
    }

    setReservaConfirmada({
      codigo: codigoGenerado,
      fecha,
      hora,
      comensales,
      mesa: mesaSeleccionada,
      nombre: datosCliente.nombre.trim(),
      telefono: datosCliente.telefono.trim(),
      email: datosCliente.email.trim() || 'cliente@pasajista.pe',
      notasAdicionales: datosCliente.notasAdicionales.trim(),
      pago: datosPago,
      estado: 'Confirmada',
      fechaRegistro: new Date().toISOString()
    });
    setPasoActual(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const porcentajeTiempo = Math.max(
    0,
    Math.min(100, (segundosRestantes / TIEMPO_RETENCION) * 100)
  );

  return (
    <div className="pagina-reserva-layout">
      <header className="pagina-reserva-topbar">
        <Link
          to="/"
          className="pagina-reserva-marca"
          onClick={() => {
            if (bloqueoActivoIdRef.current) {
              const idLib = bloqueoActivoIdRef.current;
              bloqueoActivoIdRef.current = null;
              liberarMesaBloqueoApi(idLib, { forzar: true });
            }
          }}
        >
          <img
            src={LOGO_RESTAURANTE}
            alt={NOMBRE_RESTAURANTE}
            className="pagina-reserva-logo-img"
          />
        </Link>

        <Link
          to="/"
          className="btn-volver-inicio"
          onClick={() => {
            if (bloqueoActivoIdRef.current) {
              const idLib = bloqueoActivoIdRef.current;
              bloqueoActivoIdRef.current = null;
              liberarMesaBloqueoApi(idLib, { forzar: true });
            }
          }}
        >
          <span>Volver al Inicio</span>
        </Link>
      </header>

      <main className="pagina-reserva-wrapper">
        <div className="modal-reserva-contenedor">
          <div className="modal-reserva-cabecera">
            <div className="modal-reserva-titulo-bloque">
              <div>
                <h1 className="modal-reserva-titulo">Reserva tu Mesa en Pocos Clics</h1>
                <p className="modal-reserva-subtitulo">
                  Elige tu mesa disponible en tiempo real y asegúrala al instante
                </p>
              </div>
            </div>
          </div>

          {/* Barra simplificada de 3 pasos */}
          <div className="modal-pasos-barra">
            <div
              className={`paso-indicador-item ${pasoActual === 1 ? 'activo' : ''} ${
                pasoActual > 1 ? 'completado' : ''
              }`}
              onClick={() => pasoActual === 2 && manejarVolverAPaso1()}
            >
              <span className="paso-numero-circulo">{pasoActual > 1 ? '✓' : '1'}</span>
              <span className="paso-etiqueta-texto">1. Elegir Mesa</span>
            </div>

            <div className="paso-separador-linea" />

            <div
              className={`paso-indicador-item ${pasoActual === 2 ? 'activo' : ''} ${
                pasoActual > 2 ? 'completado' : ''
              }`}
            >
              <span className="paso-numero-circulo">{pasoActual > 2 ? '✓' : '2'}</span>
              <span className="paso-etiqueta-texto">2. Datos y Confirmación</span>
            </div>

            <div className="paso-separador-linea" />

            <div className={`paso-indicador-item ${pasoActual === 3 ? 'activo' : ''}`}>
              <span className="paso-numero-circulo">3</span>
              <span className="paso-etiqueta-texto">3. Voucher Digital</span>
            </div>
          </div>

          {avisoBloqueo && (
            <div className="modal-alerta-expirado" style={{ margin: '16px 28px 0' }}>
              <span>{avisoBloqueo}</span>
            </div>
          )}

          {tiempoExpirado && pasoActual === 2 && (
            <div className="modal-alerta-expirado">
              <span>
                El tiempo de bloqueo temporal (10:00 min) finalizó y la mesa volvió a estar libre.
              </span>
              <button
                type="button"
                className="btn-reintentar-tiempo"
                onClick={manejarVolverAPaso1}
              >
                Elegir Mesa Nuevamente
              </button>
            </div>
          )}

          <div className="modal-reserva-cuerpo">
            {pasoActual === 1 && (
              <Paso1DisponibilidadMesas
                fecha={fecha}
                setFecha={setFecha}
                hora={hora}
                setHora={setHora}
                comensales={comensales}
                setComensales={setComensales}
                mesas={mesasFiltradasPorHorario}
                reservas={listaReservasDb}
                mesaSeleccionada={mesaSeleccionada}
                onSeleccionarMesa={manejarSeleccionarMesa}
              />
            )}

            {pasoActual === 2 && mesaSeleccionada && !tiempoExpirado && (
              <form className="checkout-rapido-contenedor" onSubmit={manejarConfirmarReservaRapida}>
                {/* Banner de Cuenta Regresiva y Bloqueo Temporal Activo */}
                <div className="checkout-temporizador-banner">
                  <div className="checkout-temp-top">
                    <div>
                      <strong className="checkout-temp-titulo">
                        ⏳ Bloqueo temporal activo para {mesaSeleccionada.nombre} ({mesaSeleccionada.zonaNombre})
                      </strong>
                      <p className="checkout-temp-desc">
                        Fecha: <strong>{fecha}</strong> a las <strong>{hora} hrs</strong> ({comensales} personas). Mientras completas tus datos, esta mesa figura bloqueada temporalmente para otros clientes.
                      </p>
                    </div>
                    <div className="checkout-temp-reloj-caja">
                      <span className="checkout-temp-reloj-lbl">Tiempo restante</span>
                      <span className="checkout-temp-reloj-val">
                        {formatearReloj(segundosRestantes)}
                      </span>
                    </div>
                  </div>
                  <div className="checkout-temp-barra-fondo">
                    <div
                      className="checkout-temp-barra-progreso"
                      style={{ width: `${porcentajeTiempo}%` }}
                    />
                  </div>
                </div>

                {/* Grilla en 2 columnas: Datos Esenciales + Pago Rápido */}
                <div className="checkout-rapido-grid">
                  {/* Columna 1: Datos esenciales */}
                  <div className="checkout-card-seccion">
                    <div className="checkout-card-header">
                      <h3>Tus Datos de Reserva</h3>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="checkout-btn-cambiar-mesa"
                          onClick={manejarVolverAPaso1}
                        >
                          Cambiar Mesa
                        </button>
                        <button
                          type="button"
                          className="checkout-btn-cancelar-reserva"
                          onClick={manejarCancelarReserva}
                        >
                          Cancelar Reserva
                        </button>
                      </div>
                    </div>

                    <div className="checkout-campos-stack">
                      <div className="checkout-fila-2">
                        <div>
                          <label className="checkout-label">Nombre Completo *</label>
                          <input
                            type="text"
                            required
                            placeholder="Ej. Carlos Mendoza"
                            value={datosCliente.nombre}
                            onChange={(e) =>
                              setDatosCliente({ ...datosCliente, nombre: e.target.value })
                            }
                            className="checkout-input"
                          />
                        </div>
                        <div>
                          <label className="checkout-label">Teléfono / WhatsApp *</label>
                          <input
                            type="tel"
                            required
                            placeholder="Ej. 987 654 321"
                            value={datosCliente.telefono}
                            onChange={(e) =>
                              setDatosCliente({ ...datosCliente, telefono: e.target.value })
                            }
                            className="checkout-input"
                          />
                        </div>
                      </div>

                      <div className="checkout-fila-2">
                        <div>
                          <label className="checkout-label">Correo Electrónico *</label>
                          <input
                            type="email"
                            required
                            placeholder="correo@ejemplo.com"
                            value={datosCliente.email}
                            onChange={(e) =>
                              setDatosCliente({ ...datosCliente, email: e.target.value })
                            }
                            className="checkout-input"
                          />
                        </div>
                        <div>
                          <label className="checkout-label">DNI (Opcional - autocompleta)</label>
                          <input
                            type="text"
                            maxLength={8}
                            placeholder="Ej. 71234567"
                            value={datosCliente.dni}
                            onChange={(e) => manejarCambioDni(e.target.value)}
                            className="checkout-input"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="checkout-label">Notas adicionales (opcional)</label>
                        <input
                          type="text"
                          placeholder="Ej. Cumpleaños, alergia alimentaria, silla de bebé..."
                          value={datosCliente.notasAdicionales}
                          onChange={(e) =>
                            setDatosCliente({
                              ...datosCliente,
                              notasAdicionales: e.target.value
                            })
                          }
                          className="checkout-input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Columna 2: Garantía / Pago en 1 clic */}
                  <div className="checkout-card-seccion">
                    <div className="checkout-card-header">
                      <h3>Adelanto de Garantía</h3>
                      <span className="checkout-monto-destacado">
                        {formatearSoles(mesaSeleccionada.precioAdelanto)}
                      </span>
                    </div>

                    <p className="checkout-ayuda-pago">
                      Elige tu medio de pago preferido para confirmar la reserva de inmediato:
                    </p>

                    <div className="checkout-metodos-fila">
                      <button
                        type="button"
                        className={`checkout-metodo-pill ${metodoPago === 'yape' ? 'activo' : ''}`}
                        onClick={() => setMetodoPago('yape')}
                      >
                        <IconoYape size={24} />
                        <span>Yape</span>
                      </button>

                      <button
                        type="button"
                        className={`checkout-metodo-pill ${metodoPago === 'plin' ? 'activo' : ''}`}
                        onClick={() => setMetodoPago('plin')}
                      >
                        <IconoPlin size={24} />
                        <span>Plin</span>
                      </button>

                      <button
                        type="button"
                        className={`checkout-metodo-pill ${metodoPago === 'tarjeta' ? 'activo' : ''}`}
                        onClick={() => setMetodoPago('tarjeta')}
                      >
                        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                          <IconoVisa size={24} />
                          <IconoMastercard size={24} />
                        </div>
                        <span>Tarjeta</span>
                      </button>
                    </div>

                    {metodoPago !== 'tarjeta' ? (
                      <div className="checkout-box-metodo">
                        <div>
                          <small className="checkout-sub">
                            Número oficial {metodoPago === 'yape' ? 'Yape' : 'Plin'} PasaJista:
                          </small>
                          <div className="checkout-num-oficial">987 654 321</div>
                        </div>
                        <div>
                          <label className="checkout-label">
                            Código de operación (opcional para prueba rápida)
                          </label>
                          <input
                            type="text"
                            maxLength={12}
                            placeholder="Ej. 849201"
                            value={codigoOperacion}
                            onChange={(e) => setCodigoOperacion(e.target.value)}
                            className="checkout-input"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="checkout-box-metodo">
                        <label className="checkout-label">Tarjeta Crédito / Débito</label>
                        <input
                          type="text"
                          defaultValue="4557 **** **** 8920"
                          className="checkout-input"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="checkout-btn-confirmar"
                      disabled={guardandoReserva}
                    >
                      {guardandoReserva
                        ? 'Confirmando Reserva...'
                        : `Confirmar Reserva (${formatearSoles(mesaSeleccionada.precioAdelanto)})`}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {pasoActual === 3 && reservaConfirmada && (
              <Paso4ConfirmacionResumen
                reservaConfirmada={reservaConfirmada}
                onFinalizar={() => navigate('/')}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
