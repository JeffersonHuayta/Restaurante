import React, { useState, useEffect, useCallback } from 'react';
import { CLIENTES_FRECUENTES_DNI } from '../../data/mesasData';
import './Paso2DatosCuestionario.css';

/**
 * Componente Paso 2: Datos de Contacto y Notas Adicionales
 * Campos requeridos según protocolo:
 * - Nombre (Nombre completo del titular)
 * - Teléfono (Teléfono / WhatsApp)
 * - Correo electrónico
 * - Notas adicionales (Solicitudes especiales, alergias, ocasión a celebrar, etc.)
 */
export default function Paso2DatosCuestionario({
  mesa,
  fecha,
  hora,
  comensales,
  segundosRestantes,
  tiempoExpirado,
  datosCliente,
  setDatosCliente,
  onVolverPaso1,
  onContinuarPago
}) {
  const [clienteEncontrado, setClienteEncontrado] = useState(false);
  const [mostrarDniFrecuente, setMostrarDniFrecuente] = useState(false);

  // Formato MM:SS del temporizador de retención
  const minutos = Math.floor(segundosRestantes / 60);
  const segundos = segundosRestantes % 60;
  const tiempoFormateado = `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
  const porcentaje = Math.max(0, Math.min(100, (segundosRestantes / 600) * 100));

  // Chips de sugerencia rápida para las Notas Adicionales
  const sugerenciasNotas = [
    'Cumpleaños',
    'Aniversario',
    'Reunión de Negocios',
    'Opción Vegetariana',
    'Sin Gluten',
    'Alergia a Mariscos',
    'Silla para Bebé',
    'Cerca a la Cava',
    'Mesa Tranquila'
  ];

  // Buscar cliente frecuente por DNI si decide usarlo
  const buscarClientePorDni = useCallback((dniABuscar) => {
    const dniLimpio = (dniABuscar || datosCliente.dni || '').trim();
    if (CLIENTES_FRECUENTES_DNI[dniLimpio]) {
      const c = CLIENTES_FRECUENTES_DNI[dniLimpio];
      setDatosCliente((prev) => ({
        ...prev,
        dni: c.dni,
        nombre: c.nombreCompleto || `${c.nombres} ${c.apellidos}`,
        telefono: c.telefono,
        email: c.email,
        notasAdicionales: prev.notasAdicionales
          ? `${prev.notasAdicionales}. ${c.notas}`
          : c.notas
      }));
      setClienteEncontrado(true);
    } else {
      setClienteEncontrado(false);
    }
  }, [datosCliente.dni, setDatosCliente]);

  useEffect(() => {
    if (datosCliente.dni && datosCliente.dni.length === 8) {
      buscarClientePorDni(datosCliente.dni);
    }
  }, [datosCliente.dni, buscarClientePorDni]);

  // Agregar chip a notas adicionales
  const agregarNotaRapida = (nota) => {
    const actual = datosCliente.notasAdicionales || '';
    if (!actual.includes(nota)) {
      const nuevoTexto = actual ? `${actual}, ${nota}` : nota;
      setDatosCliente({ ...datosCliente, notasAdicionales: nuevoTexto });
    }
  };

  // Validación y envío
  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!datosCliente.nombre || !datosCliente.nombre.trim()) {
      alert('Por favor, ingresa el nombre del titular de la reserva.');
      return;
    }
    if (!datosCliente.telefono || !datosCliente.telefono.trim()) {
      alert('Por favor, ingresa un teléfono o número de WhatsApp de contacto.');
      return;
    }
    if (!datosCliente.email || !datosCliente.email.trim()) {
      alert('Por favor, ingresa tu correo electrónico para enviarte la confirmación.');
      return;
    }

    onContinuarPago();
  };

  return (
    <form className="paso2-contenedor" onSubmit={manejarEnvio}>
      {/* 1. Resumen de la Selección (Fecha, Hora, Mesa) y Temporizador */}
      <div className="paso2-resumen-cabecera">
        <div className="paso2-mesa-pill-resumen">
          <div className="paso2-mesa-pill-icono">🪑</div>
          <div className="paso2-mesa-pill-info">
            <div className="paso2-mesa-pill-titulo">
              Mesa: <strong>{mesa.nombre}</strong> ({mesa.zonaNombre})
            </div>
            <div className="paso2-mesa-pill-detalles">
              <span>📅 {fecha}</span>
              <span>•</span>
              <span>⏰ {hora} hrs</span>
              <span>•</span>
              <span>👥 {comensales} personas</span>
            </div>
          </div>
          <button
            type="button"
            className="paso2-btn-cambiar-mesa"
            onClick={onVolverPaso1}
            title="Cambiar fecha, hora o mesa"
          >
            Cambiar
          </button>
        </div>

        {/* Temporizador de Retención */}
        <div className="paso2-temporizador-box">
          <div className="paso2-temporizador-fila">
            <span className="paso2-temporizador-texto">
              ⏳ Mesa retenida temporalmente:
            </span>
            <span className={`paso2-reloj ${segundosRestantes < 120 ? 'alerta' : ''}`}>
              {tiempoFormateado}
            </span>
          </div>
          <div className="paso2-barra-progreso-bg">
            <div
              className="paso2-barra-progreso"
              style={{ width: `${porcentaje}%` }}
            />
          </div>
        </div>
      </div>

      {tiempoExpirado && (
        <div className="paso2-alerta-expirado">
          ⚠️ El tiempo de retención ha expirado. Por favor regresa al Paso 1 para verificar la disponibilidad de la mesa.
        </div>
      )}

      {/* 2. Bloque Principal: Nombre, Teléfono, Correo Electrónico */}
      <div className="paso2-bloque-seccion">
        <div className="paso2-seccion-cabecera">
          <h4 className="paso2-seccion-titulo">
            <span>👤</span> Datos del Titular de la Reserva
          </h4>
          <span className="paso2-campos-requeridos-hint">* Campos requeridos</span>
        </div>

        <div className="paso2-grilla-campos">
          {/* Nombre */}
          <div className="paso2-campo-grupo">
            <label className="paso2-campo-label">
              <span>Nombre y Apellido *</span>
            </label>
            <input
              type="text"
              placeholder="Ej. Carlos Mendoza"
              value={datosCliente.nombre || ''}
              onChange={(e) => setDatosCliente({ ...datosCliente, nombre: e.target.value })}
              className="paso2-input"
              required
              autoFocus
            />
          </div>

          {/* Teléfono */}
          <div className="paso2-campo-grupo">
            <label className="paso2-campo-label">
              <span>Teléfono / WhatsApp *</span>
            </label>
            <input
              type="tel"
              placeholder="Ej. 987 654 321"
              value={datosCliente.telefono || ''}
              onChange={(e) => setDatosCliente({ ...datosCliente, telefono: e.target.value })}
              className="paso2-input"
              required
            />
          </div>

          {/* Correo Electrónico */}
          <div className="paso2-campo-grupo paso2-col-completa">
            <label className="paso2-campo-label">
              <span>Correo Electrónico (Para envío del Voucher y Comprobante) *</span>
            </label>
            <input
              type="email"
              placeholder="Ej. carlos.mendoza@gmail.com"
              value={datosCliente.email || ''}
              onChange={(e) => setDatosCliente({ ...datosCliente, email: e.target.value })}
              className="paso2-input"
              required
            />
          </div>
        </div>
      </div>

      {/* 3. Bloque: Notas Adicionales */}
      <div className="paso2-bloque-seccion">
        <div className="paso2-seccion-cabecera">
          <h4 className="paso2-seccion-titulo">
            <span>📝</span> Notas Adicionales
          </h4>
          <span className="paso2-opcional-hint">Opcional</span>
        </div>
        <p className="paso2-seccion-descripcion">
          Cuéntanos si celebras alguna ocasión especial, si algún comensal tiene alergias o restricciones alimentarias, o cualquier preferencia para tu estancia.
        </p>

        {/* Sugerencias Rápidas */}
        <div className="paso2-chips-notas-rapidas">
          <span className="paso2-chips-label">Atajos rápidos:</span>
          {sugerenciasNotas.map((nota, i) => (
            <button
              key={i}
              type="button"
              className="paso2-chip-nota-btn"
              onClick={() => agregarNotaRapida(nota)}
            >
              {nota}
            </button>
          ))}
        </div>

        {/* Textarea de Notas Adicionales */}
        <div className="paso2-campo-grupo">
          <textarea
            rows="3"
            placeholder="Ej. Celebraremos nuestro aniversario de bodas. Por favor preparar copa de bienvenida. Una persona es alérgica a mariscos y requerimos una silla alta para bebé."
            value={datosCliente.notasAdicionales || ''}
            onChange={(e) => setDatosCliente({ ...datosCliente, notasAdicionales: e.target.value })}
            className="paso2-textarea"
          />
        </div>
      </div>

      {/* 4. Asistente Opcional para Clientes Frecuentes */}
      <div className="paso2-acordeon-frecuente">
        <button
          type="button"
          className="paso2-btn-toggle-frecuente"
          onClick={() => setMostrarDniFrecuente(!mostrarDniFrecuente)}
        >
          <span>¿Eres cliente frecuente con DNI registrado?</span>
          <span>{mostrarDniFrecuente ? 'Ocultar' : 'Autocompletar'}</span>
        </button>

        {mostrarDniFrecuente && (
          <div className="paso2-dni-box">
            <div className="paso2-dni-fila">
              <input
                type="text"
                maxLength="8"
                placeholder="Ingresa DNI (Ej. 71234567)"
                value={datosCliente.dni || ''}
                onChange={(e) => setDatosCliente({ ...datosCliente, dni: e.target.value.replace(/\D/g, '') })}
                className="paso2-input"
              />
              <button
                type="button"
                className="paso2-btn-buscar-dni"
                onClick={() => buscarClientePorDni(datosCliente.dni)}
              >
                Buscar DNI
              </button>
            </div>
            {clienteEncontrado && (
              <p className="paso2-dni-exito">
                ¡Cliente Frecuente Encontrado! Se han cargado tus datos registrados.
              </p>
            )}
          </div>
        )}
      </div>

      {/* 5. Botones de Acción */}
      <div className="paso2-acciones-fila">
        <button
          type="button"
          className="boton-accion-secundario"
          onClick={onVolverPaso1}
        >
          Volver a Elegir Mesa / Horario
        </button>

        <button
          type="submit"
          className="boton-accion-principal"
          disabled={tiempoExpirado}
        >
          <span>Continuar a Confirmación y Garantía</span>
        </button>
      </div>
    </form>
  );
}
