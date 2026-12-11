import React, { useState } from 'react';
import { formatearSoles } from '../../data/mesasData';
import { IconoYape, IconoPlin, IconoVisa, IconoMastercard } from '../Common/IconosOficiales';
import './Paso3PasarelaPago.css';

/**
 * Componente Paso 3: Pasarela de Pago y Garantía de Reserva
 * Muestra el resumen completo (Fecha, Hora, Mesa, Nombre, Teléfono, Correo, Notas)
 * y opciones de pago con Yape, Plin o Tarjeta.
 */
export default function Paso3PasarelaPago({
  mesa,
  comensales,
  fecha,
  hora,
  cliente,
  onConfirmarPago,
  onVolverPaso2
}) {
  const [modalidadPago, setModalidadPago] = useState('adelanto');
  const [metodoPago, setMetodoPago] = useState('yape');
  const [codigoOperacion, setCodigoOperacion] = useState('');
  const [procesando, setProcesando] = useState(false);

  // Tarjeta simulada
  const [tarjeta, setTarjeta] = useState({
    numero: '4557 **** **** 8920',
    vencimiento: '12/28',
    cvv: '884'
  });

  // Montos
  const montoAdelanto = mesa.precioAdelanto || 30.00;
  const montoTotal = montoAdelanto + (comensales * 80.00);
  const montoAPagar = modalidadPago === 'adelanto' ? montoAdelanto : montoTotal;

  const manejarSubmit = (e) => {
    e.preventDefault();
    setProcesando(true);

    setTimeout(() => {
      setProcesando(false);
      onConfirmarPago({
        modalidad: modalidadPago,
        monto: montoAPagar,
        metodo: metodoPago,
        comprobante: codigoOperacion || `OP-${Math.floor(100000 + Math.random() * 900000)}`
      });
    }, 1000);
  };

  return (
    <form className="paso3-contenedor" onSubmit={manejarSubmit}>
      {/* 1. Resumen Completo de la Reserva antes de pagar */}
      <div className="paso3-bloque-resumen">
        <h4 className="paso3-seccion-titulo">
          <span>📋</span> Resumen de tu Reserva
        </h4>

        <div className="paso3-resumen-grid">
          <div className="paso3-resumen-item">
            <span className="paso3-resumen-lbl">📅 Fecha & Hora</span>
            <span className="paso3-resumen-val destacado">{fecha} • {hora} hrs</span>
          </div>

          <div className="paso3-resumen-item">
            <span className="paso3-resumen-lbl">🪑 Mesa Seleccionada</span>
            <span className="paso3-resumen-val">{mesa.nombre} ({mesa.zonaNombre})</span>
          </div>

          <div className="paso3-resumen-item">
            <span className="paso3-resumen-lbl">👤 Titular</span>
            <span className="paso3-resumen-val">{cliente.nombre}</span>
          </div>

          <div className="paso3-resumen-item">
            <span className="paso3-resumen-lbl">📱 Teléfono / WhatsApp</span>
            <span className="paso3-resumen-val">{cliente.telefono}</span>
          </div>

          <div className="paso3-resumen-item paso3-col-span2">
            <span className="paso3-resumen-lbl">✉️ Correo Electrónico</span>
            <span className="paso3-resumen-val">{cliente.email}</span>
          </div>

          {cliente.notasAdicionales && (
            <div className="paso3-resumen-item paso3-col-span2 paso3-notas-box">
              <span className="paso3-resumen-lbl">📝 Notas Adicionales</span>
              <p className="paso3-notas-texto">"{cliente.notasAdicionales}"</p>
            </div>
          )}
        </div>
      </div>

      {/* 2. Modalidad de Pago */}
      <div className="paso3-bloque-seccion">
        <h4 className="paso3-seccion-titulo">
          <span>💰</span> 1. Elige la Modalidad de Pago
        </h4>

        <div className="paso3-modalidad-selector">
          {/* Adelanto */}
          <div
            className={`paso3-modalidad-card ${modalidadPago === 'adelanto' ? 'seleccionado' : ''}`}
            onClick={() => setModalidadPago('adelanto')}
          >
            <div className="paso3-modalidad-radio">
              <span>{modalidadPago === 'adelanto' ? '🔘' : '⚪'}</span>
              <strong>Pago de Adelanto</strong>
            </div>
            <div className="paso3-modalidad-precio">{formatearSoles(montoAdelanto)}</div>
            <p className="paso3-modalidad-desc">
              Garantiza la reserva de la mesa. El saldo del consumo se cancela al finalizar la visita en el restaurante.
            </p>
          </div>

          {/* Pago Total */}
          <div
            className={`paso3-modalidad-card ${modalidadPago === 'total' ? 'seleccionado' : ''}`}
            onClick={() => setModalidadPago('total')}
          >
            <div className="paso3-modalidad-radio">
              <span>{modalidadPago === 'total' ? '🔘' : '⚪'}</span>
              <strong>Pago Total Estimado</strong>
            </div>
            <div className="paso3-modalidad-precio">{formatearSoles(montoTotal)}</div>
            <p className="paso3-modalidad-desc">
              Incluye reserva de mesa más menú sugerido de 3 tiempos ({comensales} personas). ¡Llega y disfruta sin esperas!
            </p>
          </div>
        </div>
      </div>

      {/* 3. Métodos de Pago con Logos Oficiales */}
      <div className="paso3-bloque-seccion">
        <h4 className="paso3-seccion-titulo">
          <span>💳</span> 2. Método de Pago
        </h4>

        <div className="paso3-metodos-grid">
          <button
            type="button"
            className={`paso3-metodo-btn ${metodoPago === 'yape' ? 'activo' : ''}`}
            onClick={() => setMetodoPago('yape')}
          >
            <IconoYape size={26} />
            <span className="paso3-metodo-texto">Yape</span>
          </button>

          <button
            type="button"
            className={`paso3-metodo-btn ${metodoPago === 'plin' ? 'activo' : ''}`}
            onClick={() => setMetodoPago('plin')}
          >
            <IconoPlin size={26} />
            <span className="paso3-metodo-texto">Plin</span>
          </button>

          <button
            type="button"
            className={`paso3-metodo-btn ${metodoPago === 'tarjeta' ? 'activo' : ''}`}
            onClick={() => setMetodoPago('tarjeta')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <IconoVisa size={28} />
              <IconoMastercard size={28} />
            </div>
            <span className="paso3-metodo-texto">Tarjeta Crédito / Débito</span>
          </button>
        </div>

        {/* Detalle del Método de Pago */}
        <div className="paso3-panel-detalle">
          {metodoPago === 'yape' && (
            <div className="paso3-pago-caja">
              <div className="paso3-qr-box">
                <IconoYape size={38} />
                <span className="paso3-qr-txt">QR Oficial Yape</span>
              </div>
              <div className="paso3-info-pago">
                <small style={{ color: '#8B8E99' }}>Número oficial de Yape:</small>
                <span className="paso3-numero-pago">987 654 321</span>
                <small style={{ color: '#9CA3AF' }}>Pasajista Alta Gastronomía SAC</small>
                <div style={{ marginTop: '10px' }}>
                  <label className="paso3-campo-sublabel">Código de Operación (6 dígitos):</label>
                  <input
                    type="text"
                    maxLength="8"
                    placeholder="Ej. 823419"
                    value={codigoOperacion}
                    onChange={(e) => setCodigoOperacion(e.target.value)}
                    className="paso3-input-pago"
                  />
                </div>
              </div>
            </div>
          )}

          {metodoPago === 'plin' && (
            <div className="paso3-pago-caja">
              <div className="paso3-qr-box">
                <IconoPlin size={38} />
                <span className="paso3-qr-txt">QR Oficial Plin</span>
              </div>
              <div className="paso3-info-pago">
                <small style={{ color: '#8B8E99' }}>Transferir vía Plin al:</small>
                <span className="paso3-numero-pago">987 654 321</span>
                <small style={{ color: '#9CA3AF' }}>BBVA / Interbank / Scotiabank</small>
                <div style={{ marginTop: '10px' }}>
                  <label className="paso3-campo-sublabel">Número de Referencia Plin:</label>
                  <input
                    type="text"
                    placeholder="Ej. PLIN-9812"
                    value={codigoOperacion}
                    onChange={(e) => setCodigoOperacion(e.target.value)}
                    className="paso3-input-pago"
                  />
                </div>
              </div>
            </div>
          )}

          {metodoPago === 'tarjeta' && (
            <div className="paso3-tarjeta-form">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <span style={{ fontSize: '0.85rem', color: '#9CA3AF' }}>Tarjetas aceptadas:</span>
                <IconoVisa size={32} />
                <IconoMastercard size={32} />
              </div>

              <div className="paso3-campo-grupo">
                <label className="paso3-campo-sublabel">Número de Tarjeta (Visa / Mastercard / Amex)</label>
                <input
                  type="text"
                  value={tarjeta.numero}
                  onChange={(e) => setTarjeta({ ...tarjeta, numero: e.target.value })}
                  className="paso3-input-pago"
                />
              </div>

              <div className="paso3-fila-doble">
                <div className="paso3-campo-grupo">
                  <label className="paso3-campo-sublabel">Vencimiento (MM/AA)</label>
                  <input
                    type="text"
                    value={tarjeta.vencimiento}
                    onChange={(e) => setTarjeta({ ...tarjeta, vencimiento: e.target.value })}
                    className="paso3-input-pago"
                  />
                </div>

                <div className="paso3-campo-grupo">
                  <label className="paso3-campo-sublabel">CVV</label>
                  <input
                    type="password"
                    maxLength="4"
                    value={tarjeta.cvv}
                    onChange={(e) => setTarjeta({ ...tarjeta, cvv: e.target.value })}
                    className="paso3-input-pago"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Resumen de Monto a Pagar */}
      <div className="paso3-resumen-barra">
        <div>
          <span className="paso3-resumen-monto-label">
            Monto a Cobrar ({modalidadPago === 'adelanto' ? 'Adelanto de Reserva' : 'Pago Total'}):
          </span>
          <div style={{ color: '#374151', fontSize: '0.85rem', marginTop: '2px' }}>
            {mesa.nombre} • {fecha} a las {hora} hrs • {cliente.nombre}
          </div>
        </div>
        <div className="paso3-resumen-monto-valor">
          {formatearSoles(montoAPagar)}
        </div>
      </div>

      {/* 5. Acciones */}
      <div className="paso3-acciones-fila">
        <button
          type="button"
          className="boton-accion-secundario"
          onClick={onVolverPaso2}
        >
          Modificar Datos de Contacto
        </button>

        <button
          type="submit"
          className="boton-accion-principal"
          disabled={procesando}
        >
          {procesando ? (
            <span>Conectando con la pasarela segura...</span>
          ) : (
            <span>Confirmar y Pagar {formatearSoles(montoAPagar)}</span>
          )}
        </button>
      </div>
    </form>
  );
}
