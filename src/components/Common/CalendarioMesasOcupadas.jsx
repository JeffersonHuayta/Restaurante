import React, { useState, useMemo, useEffect } from 'react';
import './CalendarioMesasOcupadas.css';

const MESES_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const DIAS_SEMANA = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const pad2 = (n) => String(n).padStart(2, '0');

const aFechaISO = (year, monthIndex, day) =>
  `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;

const formatearFechaLarga = (fechaISO) => {
  if (!fechaISO) return '';
  try {
    const [y, m, d] = fechaISO.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  } catch {
    return fechaISO;
  }
};

/**
 * Componente CalendarioMesasOcupadas:
 * Calendario mensual interactivo que muestra por día cuántas y cuáles mesas están ocupadas.
 * - modo="admin": muestra detalle completo (mesa, hora, cliente, teléfono, código y estado).
 * - modo="cliente": muestra mesas y horarios ocupados del día seleccionado (sin datos privados)
 *   y sincroniza el día elegido con el formulario de reserva.
 */
export default function CalendarioMesasOcupadas({
  mesas = [],
  reservas = [],
  modo = 'cliente',
  fechaSeleccionada,
  onSeleccionarFecha
}) {
  const hoy = useMemo(() => new Date(), []);
  const hoyISO = useMemo(
    () => aFechaISO(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()),
    [hoy]
  );

  const [fechaInterna, setFechaInterna] = useState(fechaSeleccionada || hoyISO);
  const fechaActiva = fechaSeleccionada || fechaInterna;

  const [anioVista, setAnioVista] = useState(() => {
    const [y] = (fechaSeleccionada || hoyISO).split('-').map(Number);
    return y || hoy.getFullYear();
  });
  const [mesVista, setMesVista] = useState(() => {
    const [, m] = (fechaSeleccionada || hoyISO).split('-').map(Number);
    return m ? m - 1 : hoy.getMonth();
  });

  // Sincronizar mes visible si la fecha externa cambia de mes
  useEffect(() => {
    if (!fechaSeleccionada) return;
    const [y, m] = fechaSeleccionada.split('-').map(Number);
    if (y && m) {
      setAnioVista(y);
      setMesVista(m - 1);
    }
  }, [fechaSeleccionada]);

  // Agrupar reservas activas (no canceladas) por fecha YYYY-MM-DD
  const reservasPorDia = useMemo(() => {
    const mapa = {};
    for (const r of reservas) {
      if (!r || r.estado === 'Cancelada') continue;
      const f = (r.fecha || r.fechareserva || '').slice(0, 10);
      if (!f) continue;
      if (!mapa[f]) mapa[f] = [];
      mapa[f].push(r);
    }
    return mapa;
  }, [reservas]);

  // Mesas activas en catálogo
  const mesasActivas = useMemo(
    () => mesas.filter((m) => Number(m.estadogeneral ?? 1) === 1),
    [mesas]
  );

  // Mesas marcadas manualmente como ocupadas en la BD
  const mesasOcupadasManual = useMemo(
    () => mesasActivas.filter((m) => (m.estadomesa || m.estado) === 'ocupada'),
    [mesasActivas]
  );

  // Celdas del mes actual (empezando en Lunes)
  const celdasMes = useMemo(() => {
    const primerDiaSemana = new Date(anioVista, mesVista, 1).getDay(); // 0=Dom .. 6=Sab
    const offsetLunes = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;
    const totalDias = new Date(anioVista, mesVista + 1, 0).getDate();

    const celdas = [];
    for (let i = 0; i < offsetLunes; i++) {
      celdas.push({ vacio: true, key: `empty-${i}` });
    }
    for (let d = 1; d <= totalDias; d++) {
      const iso = aFechaISO(anioVista, mesVista, d);
      const resDia = reservasPorDia[iso] || [];
      celdas.push({
        vacio: false,
        key: iso,
        dia: d,
        iso,
        reservasDia: resDia,
        cantidadOcupadas: resDia.length
      });
    }
    return celdas;
  }, [anioVista, mesVista, reservasPorDia]);

  const irMesAnterior = () => {
    if (mesVista === 0) {
      setMesVista(11);
      setAnioVista((y) => y - 1);
    } else {
      setMesVista((m) => m - 1);
    }
  };

  const irMesSiguiente = () => {
    if (mesVista === 11) {
      setMesVista(0);
      setAnioVista((y) => y + 1);
    } else {
      setMesVista((m) => m + 1);
    }
  };

  const seleccionarDia = (iso) => {
    setFechaInterna(iso);
    if (onSeleccionarFecha) {
      onSeleccionarFecha(iso);
    }
  };

  const irAHoy = () => {
    setAnioVista(hoy.getFullYear());
    setMesVista(hoy.getMonth());
    seleccionarDia(hoyISO);
  };

  const reservasDelDiaSeleccionado = useMemo(
    () => reservasPorDia[fechaActiva] || [],
    [reservasPorDia, fechaActiva]
  );

  // Contar mesas únicas ocupadas ese día (reservas + ocupadas manualmente)
  const mesasUnicasOcupadas = useMemo(() => {
    const nombres = new Set();
    reservasDelDiaSeleccionado.forEach((r) => {
      nombres.add(r.mesa || r.mesa_nombre || r.mesaId);
    });
    mesasOcupadasManual.forEach((m) => {
      nombres.add(m.nombremessa || m.nombre);
    });
    return nombres.size;
  }, [reservasDelDiaSeleccionado, mesasOcupadasManual]);

  const mesasLibresEstimadas = Math.max(0, mesasActivas.length - mesasUnicasOcupadas);

  return (
    <div className="cal-ocupacion-card">
      <div className="cal-ocupacion-header">
        <div>
          <h4 className="cal-ocupacion-titulo">
            {modo === 'admin'
              ? 'Calendario de Mesas Ocupadas por Día'
              : 'Calendario de Disponibilidad y Mesas Ocupadas'}
          </h4>
          <p className="cal-ocupacion-subtitulo">
            {modo === 'admin'
              ? 'Selecciona cualquier día para ver el detalle de mesas reservadas y ocupadas.'
              : 'Haz clic en un día para revisar las mesas ocupadas y filtrar automáticamente tu fecha de reserva.'}
          </p>
        </div>

        <div className="cal-controles-mes">
          <button type="button" className="cal-btn-nav" onClick={irMesAnterior}>
            Anterior
          </button>
          <span className="cal-mes-actual">
            {MESES_ES[mesVista]} {anioVista}
          </span>
          <button type="button" className="cal-btn-nav" onClick={irMesSiguiente}>
            Siguiente
          </button>
          <button type="button" className="cal-btn-hoy" onClick={irAHoy}>
            Hoy
          </button>
        </div>
      </div>

      <div className="cal-ocupacion-cuerpo">
        {/* Columna izquierda: Grilla del calendario mensual */}
        <div className="cal-grilla-panel">
          <div className="cal-dias-semana">
            {DIAS_SEMANA.map((d) => (
              <div key={d} className="cal-dia-semana-lbl">
                {d}
              </div>
            ))}
          </div>

          <div className="cal-dias-grid">
            {celdasMes.map((celda) => {
              if (celda.vacio) {
                return <div key={celda.key} className="cal-celda-vacia" />;
              }

              const esHoy = celda.iso === hoyISO;
              const esSeleccionado = celda.iso === fechaActiva;
              const esPasado = modo === 'cliente' && celda.iso < hoyISO;
              const tieneOcupadas = celda.cantidadOcupadas > 0;

              return (
                <button
                  key={celda.key}
                  type="button"
                  disabled={esPasado}
                  onClick={() => seleccionarDia(celda.iso)}
                  className={`cal-dia-celda ${esSeleccionado ? 'seleccionado' : ''} ${
                    esHoy ? 'es-hoy' : ''
                  } ${tieneOcupadas ? 'con-ocupadas' : ''} ${esPasado ? 'pasado' : ''}`}
                >
                  <span className="cal-dia-num">{celda.dia}</span>
                  {tieneOcupadas && (
                    <span className="cal-dia-badge">
                      {celda.cantidadOcupadas} ocup.
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="cal-leyenda-pie">
            <span className="cal-leyenda-item">
              <span className="cal-dot dot-seleccionado" /> Día seleccionado
            </span>
            <span className="cal-leyenda-item">
              <span className="cal-dot dot-ocupada" /> Día con mesas ocupadas
            </span>
            <span className="cal-leyenda-item">
              <span className="cal-dot dot-libre" /> Sin reservas registradas
            </span>
          </div>
        </div>

        {/* Columna derecha: Detalle de mesas ocupadas del día seleccionado */}
        <div className="cal-detalle-panel">
          <div className="cal-detalle-cabecera">
            <span className="cal-detalle-fecha">{formatearFechaLarga(fechaActiva)}</span>
            <div className="cal-detalle-resumen">
              <span className="cal-pill-ocupada">
                {mesasUnicasOcupadas} mesa(s) ocupada(s)
              </span>
              <span className="cal-pill-libre">
                {mesasLibresEstimadas} disponible(s)
              </span>
            </div>
          </div>

          {reservasDelDiaSeleccionado.length === 0 && mesasOcupadasManual.length === 0 ? (
            <div className="cal-detalle-vacio">
              <strong>Todas las mesas activas están libres este día</strong>
              <span>
                {modo === 'admin'
                  ? 'No hay reservas registradas para esta fecha en la base de datos.'
                  : 'Puedes elegir cualquier horario y mesa disponible para esta fecha.'}
              </span>
            </div>
          ) : (
            <div className="cal-lista-ocupadas">
              {reservasDelDiaSeleccionado.map((res) => (
                <div key={res.idreserva || res.codigo} className="cal-item-ocupada">
                  <div className="cal-item-top">
                    <strong className="cal-item-mesa">
                      {res.mesa || res.mesa_nombre}
                    </strong>
                    <span className="cal-item-hora">{res.hora || res.horainicio} hrs</span>
                  </div>

                  <div className="cal-item-meta">
                    <span>{res.zonaNombre || res.zona_nombre || 'Salón Principal'}</span>
                    <span>•</span>
                    <span>{res.comensales || res.cantidadpersonas} pers.</span>
                    {modo === 'admin' && (
                      <>
                        <span>•</span>
                        <span className="cal-item-codigo">{res.codigo}</span>
                      </>
                    )}
                  </div>

                  {modo === 'admin' ? (
                    <div className="cal-item-admin-cliente">
                      <span>
                        <strong>{res.nombre}</strong> ({res.telefono})
                      </span>
                      <span className="cal-item-estado">{res.estado}</span>
                    </div>
                  ) : (
                    <div className="cal-item-cliente-aviso">
                      Mesa ocupada en este horario
                    </div>
                  )}
                </div>
              ))}

              {mesasOcupadasManual.map((m) => (
                <div key={`manual-${m.idmesa || m.id}`} className="cal-item-ocupada manual">
                  <div className="cal-item-top">
                    <strong className="cal-item-mesa">{m.nombremessa || m.nombre}</strong>
                    <span className="cal-item-hora">Todo el día</span>
                  </div>
                  <div className="cal-item-meta">
                    <span>{m.ubicacionmesa || m.zonaNombre}</span>
                    <span>•</span>
                    <span>Ocupada manualmente por administración</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

