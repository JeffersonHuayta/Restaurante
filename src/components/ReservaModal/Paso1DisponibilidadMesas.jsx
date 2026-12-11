import React, { useState } from 'react';
import {
  ZONAS_RESTAURANTE,
  HORAS_DISPONIBLES,
  formatearSoles,
  obtenerFechaLocalISO
} from '../../data/mesasData';
import CalendarioMesasOcupadas from '../Common/CalendarioMesasOcupadas';
import './Paso1DisponibilidadMesas.css';

const OPCIONES_PERSONAS_RAPIDAS = [2, 4, 6, 8, 10];

const formatearMMSS = (seg) => {
  const s = Math.max(0, Number(seg) || 0);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
};

/**
 * Paso 1 Simplificado e Interactivo:
 * Selección en pocos clics (Personas, Fecha, Hora y Zona), calendario desplegable
 * y tarjetas limpias sin etiquetas extra, mostrando Bloqueo Temporal en vivo.
 */
export default function Paso1DisponibilidadMesas({
  fecha,
  setFecha,
  hora,
  setHora,
  comensales,
  setComensales,
  mesas,
  reservas = [],
  mesaSeleccionada,
  onSeleccionarMesa
}) {
  const [zonaFiltro, setZonaFiltro] = useState('todas');
  const [mostrarCalendario, setMostrarCalendario] = useState(false);

  const hoyStr = obtenerFechaLocalISO(0);
  const mananaStr = obtenerFechaLocalISO(1);

  // Filtrar mesas por zona seleccionada
  const mesasFiltradas = mesas.filter((m) => {
    if (zonaFiltro !== 'todas' && m.zona !== zonaFiltro) return false;
    return true;
  });

  const disponiblesCount = mesasFiltradas.filter((m) => m.estado === 'disponible').length;
  const bloqueoTempCount = mesasFiltradas.filter((m) => m.estado === 'bloqueo_temporal').length;
  const ocupadasCount = mesasFiltradas.filter(
    (m) => m.estado === 'ocupada' || m.estado === 'proceso'
  ).length;

  return (
    <div className="paso1-contenedor">
      {/* Barra rápida e interactiva en pocos clics */}
      <div className="paso1-panel-filtros">
        <div className="paso1-barra-rapida-grid">
          {/* 1. Fecha en 1 clic */}
          <div className="paso1-campo-grupo">
            <div className="paso1-campo-cabecera">
              <label className="paso1-campo-etiqueta" htmlFor="input-fecha-reserva">
                1. ¿Qué día nos visitas?
              </label>
              <div className="paso1-atajos-fecha">
                <button
                  type="button"
                  className={`paso1-btn-atajo ${fecha === hoyStr ? 'activo' : ''}`}
                  onClick={() => setFecha(hoyStr)}
                >
                  Hoy
                </button>
                <button
                  type="button"
                  className={`paso1-btn-atajo ${fecha === mananaStr ? 'activo' : ''}`}
                  onClick={() => setFecha(mananaStr)}
                >
                  Mañana
                </button>
                <button
                  type="button"
                  className={`paso1-btn-atajo ${mostrarCalendario ? 'activo' : ''}`}
                  onClick={() => setMostrarCalendario((v) => !v)}
                >
                  {mostrarCalendario ? 'Ocultar Calendario' : 'Ver Calendario'}
                </button>
              </div>
            </div>

            <input
              id="input-fecha-reserva"
              type="date"
              min={hoyStr}
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="paso1-input-fecha"
              required
            />
          </div>

          {/* 2. Personas en 1 clic */}
          <div className="paso1-campo-grupo">
            <label className="paso1-campo-etiqueta">
              2. ¿Cuántas personas?
            </label>
            <div className="paso1-personas-chips">
              {OPCIONES_PERSONAS_RAPIDAS.map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`paso1-persona-chip ${comensales === num ? 'activo' : ''}`}
                  onClick={() => setComensales(num)}
                >
                  {num} pers.
                </button>
              ))}
              <div className="paso1-personas-mini-stepper">
                <button
                  type="button"
                  onClick={() => setComensales(Math.max(1, comensales - 1))}
                  aria-label="Menos personas"
                >
                  −
                </button>
                <span>{comensales}</span>
                <button
                  type="button"
                  onClick={() => setComensales(Math.min(16, comensales + 1))}
                  aria-label="Más personas"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* 3. Hora en 1 clic */}
          <div className="paso1-campo-grupo paso1-campo-horas">
            <label className="paso1-campo-etiqueta">
              3. Elige la hora
            </label>
            <div className="paso1-horas-contenedor">
              {HORAS_DISPONIBLES.map((h) => (
                <button
                  key={h}
                  type="button"
                  className={`paso1-hora-btn ${hora === h ? 'activo' : ''}`}
                  onClick={() => setHora(h)}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Zonas en 1 clic + resumen de estados */}
        <div className="paso1-barra-zonas-leyenda">
          <div className="paso1-zonas-pills">
            {ZONAS_RESTAURANTE.map((z) => (
              <button
                key={z.id}
                type="button"
                className={`paso1-zona-chip ${zonaFiltro === z.id ? 'activo' : ''}`}
                onClick={() => setZonaFiltro(z.id)}
              >
                <span>{z.label}</span>
              </button>
            ))}
          </div>

          <div className="paso1-leyenda">
            <span>
              <span className="paso1-punto-estado disponible" />
              <strong>{disponiblesCount}</strong> Libres
            </span>
            {bloqueoTempCount > 0 && (
              <span>
                <span className="paso1-punto-estado proceso" />
                <strong>{bloqueoTempCount}</strong> En proceso de reserva
              </span>
            )}
            <span>
              <span className="paso1-punto-estado ocupada" />
              <strong>{ocupadasCount}</strong> Ocupadas
            </span>
          </div>
        </div>
      </div>

      {/* Calendario mensual desplegable en 1 clic */}
      {mostrarCalendario && (
        <CalendarioMesasOcupadas
          modo="cliente"
          mesas={mesas}
          reservas={reservas}
          fechaSeleccionada={fecha}
          onSeleccionarFecha={(nuevaFecha) => {
            setFecha(nuevaFecha);
          }}
        />
      )}

      {/* Grilla limpia e interactiva de Mesas */}
      <div className="paso1-seccion-mesas">
        {mesasFiltradas.length === 0 ? (
          <div className="paso1-sin-mesas">
            <h4>No hay mesas en esta zona</h4>
            <p>Elige otra zona para ver las mesas disponibles.</p>
          </div>
        ) : (
          <div className="paso1-grilla-mesas">
            {mesasFiltradas.map((mesa) => {
              const esDisponible = mesa.estado === 'disponible';
              const esBloqueoTemporal = mesa.estado === 'bloqueo_temporal';
              const esMantenimiento = mesa.estado === 'proceso';
              const esSeleccionada = mesaSeleccionada && mesaSeleccionada.id === mesa.id;
              const capacidadSuficiente = mesa.capacidad >= comensales;

              let claseEstado = 'mesa-disponible';
              let badgeTxt = '🟢 Disponible';
              let badgeClase = 'disponible';

              if (esBloqueoTemporal) {
                claseEstado = 'mesa-bloqueo-temporal';
                badgeTxt = `⏳ Bloqueo Temporal (${formatearMMSS(mesa.segundosRestantesBloqueo)})`;
                badgeClase = 'proceso';
              } else if (esMantenimiento) {
                claseEstado = 'mesa-proceso';
                badgeTxt = '🟡 No disponible';
                badgeClase = 'proceso';
              } else if (!esDisponible) {
                claseEstado = 'mesa-ocupada';
                badgeTxt = '🔴 Ocupada';
                badgeClase = 'ocupada';
              }

              return (
                <div
                  key={mesa.idmesa || mesa.id}
                  className={`paso1-tarjeta-mesa ${claseEstado} ${esSeleccionada ? 'seleccionada' : ''}`}
                  onClick={() => esDisponible && onSeleccionarMesa(mesa)}
                >
                  <div className="paso1-mesa-img-box">
                    <img
                      src={mesa.imagen}
                      alt={mesa.nombre}
                      className="paso1-mesa-img"
                      loading="lazy"
                    />
                    <span className={`paso1-mesa-badge-estado ${badgeClase}`}>
                      {badgeTxt}
                    </span>
                    <span className="paso1-mesa-badge-zona">
                      {mesa.zonaNombre}
                    </span>
                  </div>

                  <div className="paso1-mesa-cuerpo">
                    <div className="paso1-mesa-nombre-fila">
                      <h4 className="paso1-mesa-nombre">{mesa.nombre}</h4>
                      <span className="paso1-mesa-id">{mesa.id}</span>
                    </div>

                    <p className="paso1-mesa-descripcion">{mesa.descripcion}</p>

                    <div className="paso1-mesa-capacidad">
                      <span>Capacidad: hasta <strong>{mesa.capacidad} personas</strong></span>
                      {!capacidadSuficiente && (
                        <span className="paso1-alerta-capacidad">
                          (Sugerida hasta {mesa.capacidad}p)
                        </span>
                      )}
                    </div>

                    {esBloqueoTemporal && (
                      <div className="paso1-aviso-bloqueo-temporal">
                        Alguien está reservando esta mesa en este momento. Se liberará si no confirma en{' '}
                        <strong>{formatearMMSS(mesa.segundosRestantesBloqueo)}</strong>.
                      </div>
                    )}

                    <div className="paso1-mesa-pie">
                      <div>
                        <small className="paso1-adelanto-lbl">Adelanto</small>
                        <span className="paso1-mesa-precio-valor">
                          {formatearSoles(mesa.precioAdelanto)}
                        </span>
                      </div>

                      {esDisponible ? (
                        <button
                          type="button"
                          className="paso1-btn-elegir disponible"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSeleccionarMesa(mesa);
                          }}
                        >
                          Reservar Mesa
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="paso1-btn-elegir ocupada"
                          disabled
                        >
                          {esBloqueoTemporal
                            ? 'En proceso de reserva...'
                            : esMantenimiento
                            ? 'Bloqueada'
                            : 'Ocupada'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
