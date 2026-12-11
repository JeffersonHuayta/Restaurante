import React from 'react';
import { LOGO_RESTAURANTE, NOMBRE_RESTAURANTE, formatearSoles } from '../../data/mesasData';
import './TicketQRModal.css';

/**
 * Modal para visualizar y descargar el Ticket QR oficial de la reserva.
 * Todos los botones contienen texto plano sin iconos.
 */
export default function TicketQRModal({ reserva, cliente, onCerrar }) {
  if (!reserva) return null;

  const handleImprimir = () => {
    window.print();
  };

  return (
    <div className="ticket-qr-overlay" role="dialog" aria-modal="true">
      <div className="ticket-qr-contenedor">
        {/* Botón cerrar */}
        <button
          type="button"
          className="ticket-qr-btn-cerrar"
          onClick={onCerrar}
          aria-label="Cerrar ticket"
        >
          ✕
        </button>

        {/* Cabecera del Voucher */}
        <div className="ticket-qr-cabecera">
          <img
            src={LOGO_RESTAURANTE}
            alt={NOMBRE_RESTAURANTE}
            className="ticket-qr-logo"
          />
          <span className="ticket-qr-subtitulo">Comprobante Oficial de Reserva</span>
        </div>

        {/* Código destacado */}
        <div className="ticket-qr-codigo-bloque">
          <span className="ticket-qr-codigo-etiqueta">Código de Reserva</span>
          <span className="ticket-qr-codigo-valor">{reserva.codigo}</span>
          <span className="ticket-qr-estado-badge">🟢 Confirmada</span>
        </div>

        {/* Gráfico QR Simulado de Alta Precisión */}
        <div className="ticket-qr-codigo-visual">
          <svg
            className="ticket-qr-svg"
            viewBox="0 0 160 160"
            width="150"
            height="150"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Fondo */}
            <rect width="160" height="160" fill="#FFFFFF" rx="8" />
            {/* Esquinas de posicionamiento */}
            <rect x="14" y="14" width="36" height="36" fill="#0E0F12" />
            <rect x="20" y="20" width="24" height="24" fill="#FFFFFF" />
            <rect x="26" y="26" width="12" height="12" fill="#D4AF37" />

            <rect x="110" y="14" width="36" height="36" fill="#0E0F12" />
            <rect x="116" y="20" width="24" height="24" fill="#FFFFFF" />
            <rect x="122" y="26" width="12" height="12" fill="#D4AF37" />

            <rect x="14" y="110" width="36" height="36" fill="#0E0F12" />
            <rect x="20" y="116" width="24" height="24" fill="#FFFFFF" />
            <rect x="26" y="122" width="12" height="12" fill="#D4AF37" />

            {/* Patrones de datos QR */}
            <rect x="58" y="18" width="8" height="8" fill="#18191E" />
            <rect x="74" y="18" width="8" height="8" fill="#18191E" />
            <rect x="90" y="18" width="8" height="8" fill="#18191E" />

            <rect x="58" y="34" width="8" height="8" fill="#18191E" />
            <rect x="82" y="34" width="8" height="8" fill="#18191E" />

            <rect x="18" y="58" width="8" height="8" fill="#18191E" />
            <rect x="34" y="58" width="8" height="8" fill="#18191E" />
            <rect x="50" y="58" width="8" height="8" fill="#18191E" />
            <rect x="66" y="58" width="8" height="8" fill="#18191E" />
            <rect x="82" y="58" width="8" height="8" fill="#18191E" />
            <rect x="98" y="58" width="8" height="8" fill="#18191E" />
            <rect x="122" y="58" width="8" height="8" fill="#18191E" />
            <rect x="138" y="58" width="8" height="8" fill="#18191E" />

            <rect x="18" y="74" width="8" height="8" fill="#18191E" />
            <rect x="42" y="74" width="8" height="8" fill="#18191E" />
            <rect x="58" y="74" width="8" height="8" fill="#D4AF37" />
            <rect x="74" y="74" width="8" height="8" fill="#18191E" />
            <rect x="98" y="74" width="8" height="8" fill="#18191E" />
            <rect x="114" y="74" width="8" height="8" fill="#18191E" />
            <rect x="130" y="74" width="8" height="8" fill="#18191E" />

            <rect x="26" y="90" width="8" height="8" fill="#18191E" />
            <rect x="50" y="90" width="8" height="8" fill="#18191E" />
            <rect x="66" y="90" width="8" height="8" fill="#18191E" />
            <rect x="90" y="90" width="8" height="8" fill="#18191E" />
            <rect x="106" y="90" width="8" height="8" fill="#18191E" />
            <rect x="130" y="90" width="8" height="8" fill="#18191E" />

            <rect x="58" y="106" width="8" height="8" fill="#18191E" />
            <rect x="74" y="106" width="8" height="8" fill="#18191E" />
            <rect x="98" y="106" width="8" height="8" fill="#18191E" />
            <rect x="122" y="106" width="8" height="8" fill="#18191E" />

            <rect x="58" y="122" width="8" height="8" fill="#18191E" />
            <rect x="82" y="122" width="8" height="8" fill="#18191E" />
            <rect x="106" y="122" width="8" height="8" fill="#18191E" />
            <rect x="130" y="122" width="8" height="8" fill="#18191E" />

            <rect x="58" y="138" width="8" height="8" fill="#18191E" />
            <rect x="74" y="138" width="8" height="8" fill="#18191E" />
            <rect x="98" y="138" width="8" height="8" fill="#18191E" />
            <rect x="114" y="138" width="8" height="8" fill="#18191E" />
            <rect x="138" y="138" width="8" height="8" fill="#18191E" />
          </svg>
          <small className="ticket-qr-instruccion">Presenta este código al ingresar al restaurante</small>
        </div>

        {/* Detalles en dos columnas */}
        <div className="ticket-qr-datos-grilla">
          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Titular:</span>
            <span className="ticket-qr-val">{cliente?.nombre || 'Carlos Mendoza'}</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">DNI:</span>
            <span className="ticket-qr-val">{cliente?.dni || '71234567'}</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Fecha:</span>
            <span className="ticket-qr-val">{reserva.fecha}</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Hora:</span>
            <span className="ticket-qr-val">{reserva.hora} hrs</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Mesa:</span>
            <span className="ticket-qr-val">{reserva.mesaNombre || 'Mesa Reservada'}</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Zona:</span>
            <span className="ticket-qr-val">{reserva.zonaNombre || 'Salón Principal'}</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Comensales:</span>
            <span className="ticket-qr-val">{reserva.comensales} personas</span>
          </div>

          <div className="ticket-qr-dato">
            <span className="ticket-qr-label">Adelanto:</span>
            <span className="ticket-qr-val ticket-qr-monto">
              {formatearSoles(reserva.montoAdelanto || 30)}
            </span>
          </div>
        </div>

        {/* Acciones */}
        <div className="ticket-qr-acciones">
          <button
            type="button"
            className="ticket-qr-btn-imprimir"
            onClick={handleImprimir}
          >
            Descargar Voucher
          </button>
          <button
            type="button"
            className="ticket-qr-btn-cerrar-sec"
            onClick={onCerrar}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

