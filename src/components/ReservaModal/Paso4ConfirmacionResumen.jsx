import React from 'react';
import {
  formatearSoles,
  generarEnlaceGoogleCalendar,
  generarEnlaceWhatsApp,
  LOGO_RESTAURANTE,
  NOMBRE_RESTAURANTE
} from '../../data/mesasData';
import './Paso4ConfirmacionResumen.css';

/**
 * Componente Paso 4: Confirmación y Ticket Digital
 * Muestra el voucher digital oficial con:
 * - Código único de reserva (#RES-XXXX)
 * - Nombre, Teléfono, Correo Electrónico
 * - Fecha, Hora, Mesa y Comensales
 * - Notas Adicionales
 * - Comprobante de pago/adelanto
 * - Botones directos a Google Calendar, WhatsApp e impresión
 */
export default function Paso4ConfirmacionResumen({
  reservaConfirmada,
  onFinalizar
}) {
  const {
    codigo,
    fecha,
    hora,
    comensales,
    mesa,
    nombre,
    telefono,
    email,
    notasAdicionales,
    pago
  } = reservaConfirmada;

  const mesaNombre = mesa ? mesa.nombre : 'Mesa Reservada';
  const zonaNombre = mesa ? mesa.zonaNombre : 'Zona Principal';

  // Enlace dinámico para Google Calendar
  const enlaceGoogleCalendar = generarEnlaceGoogleCalendar({
    codigo,
    fecha,
    hora,
    comensales,
    mesaNombre,
    zonaNombre,
    nombre,
    notasAdicionales
  });

  // Enlace para WhatsApp
  const enlaceWhatsApp = generarEnlaceWhatsApp({
    codigo,
    fecha,
    hora,
    mesaNombre,
    nombre,
    comensales,
    notasAdicionales
  });

  const manejarImprimir = () => {
    window.print();
  };

  return (
    <div className="paso4-contenedor">
      {/* 1. Banner de Éxito */}
      <div className="paso4-banner-exito">
        <div className="paso4-icono-check">✓</div>
        <h3 className="paso4-titulo-exito">¡Reserva Asegurada con Éxito!</h3>
        <p className="paso4-subtitulo-exito">
          Hemos enviado los detalles completos a <strong>{email}</strong> y registrado tu mesa en tiempo real.
        </p>
      </div>

      {/* 2. Ticket Digital Oficial */}
      <div className="paso4-ticket-card">
        <div className="paso4-ticket-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src={LOGO_RESTAURANTE}
              alt={NOMBRE_RESTAURANTE}
              style={{ height: '42px', objectFit: 'contain' }}
            />
            <span className="paso4-ticket-tag">Voucher Oficial de Reserva</span>
          </div>
          <div className="paso4-ticket-codigo-box">
            <span className="paso4-ticket-codigo-lbl">Código</span>
            <div className="paso4-ticket-codigo-val">{codigo}</div>
          </div>
        </div>

        <div className="paso4-ticket-body">
          <div className="paso4-ticket-grid">
            {/* Nombre */}
            <div className="paso4-dato-box">
              <span className="paso4-dato-lbl">Titular de la Reserva</span>
              <span className="paso4-dato-val">{nombre}</span>
            </div>

            {/* Teléfono */}
            <div className="paso4-dato-box">
              <span className="paso4-dato-lbl">Teléfono / WhatsApp</span>
              <span className="paso4-dato-val">{telefono}</span>
            </div>

            {/* Correo Electrónico */}
            <div className="paso4-dato-box paso4-col-2">
              <span className="paso4-dato-lbl">Correo Electrónico</span>
              <span className="paso4-dato-val">{email}</span>
            </div>

            {/* Fecha y Hora */}
            <div className="paso4-dato-box">
              <span className="paso4-dato-lbl">Fecha y Horario</span>
              <span className="paso4-dato-val acento">{fecha} • {hora} hrs</span>
            </div>

            {/* Mesa y Zona */}
            <div className="paso4-dato-box">
              <span className="paso4-dato-lbl">Mesa Asignada</span>
              <span className="paso4-dato-val">{mesaNombre} ({zonaNombre})</span>
            </div>

            {/* Comensales */}
            <div className="paso4-dato-box">
              <span className="paso4-dato-lbl">Comensales</span>
              <span className="paso4-dato-val">{comensales} {comensales === 1 ? 'persona' : 'personas'}</span>
            </div>

            {/* Pago */}
            <div className="paso4-dato-box">
              <span className="paso4-dato-lbl">
                Garantía ({pago.modalidad === 'adelanto' ? 'Adelanto' : 'Total'})
              </span>
              <span className="paso4-dato-val monto">
                {formatearSoles(pago.monto)} ({pago.metodo})
              </span>
            </div>

            {/* Notas Adicionales */}
            {notasAdicionales && (
              <div className="paso4-dato-box paso4-col-2 paso4-notas-bloque">
                <span className="paso4-dato-lbl">Notas Adicionales / Solicitudes</span>
                <p className="paso4-notas-val">"{notasAdicionales}"</p>
              </div>
            )}
          </div>
        </div>

        <div className="paso4-ticket-pie">
          <div className="paso4-ticket-ubicacion">
            📍 Av. El Golf 450, San Isidro, Lima, Perú
          </div>
          <span className="paso4-badge-pago-exito">● Mesa Confirmada</span>
        </div>
      </div>

      {/* 3. Acciones Post-Reserva */}
      <div className="paso4-acciones">
        <a
          href={enlaceGoogleCalendar}
          target="_blank"
          rel="noopener noreferrer"
          className="paso4-btn-calendar"
        >
          <span>Agregar a Google Calendar</span>
        </a>

        <a
          href={enlaceWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="paso4-btn-whatsapp"
        >
          <span>Compartir en WhatsApp</span>
        </a>

        <button
          type="button"
          className="paso4-btn-imprimir"
          onClick={manejarImprimir}
        >
          <span>Imprimir Voucher</span>
        </button>

        <button
          type="button"
          className="boton-accion-principal"
          onClick={onFinalizar}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <span>Finalizar y Volver al Menú Principal</span>
        </button>
      </div>
    </div>
  );
}
