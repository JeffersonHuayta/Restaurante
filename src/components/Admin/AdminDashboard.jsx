import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LOGO_RESTAURANTE,
  NOMBRE_RESTAURANTE,
  obtenerResenas,
  obtenerFechaLocalISO
} from '../../data/mesasData';
import { listarPlatosApi } from '../../services/platosApi';
import { listarMesasApi } from '../../services/mesasApi';
import { listarReservasApi } from '../../services/reservasApi';
import { SET_PLATOS } from '../../Reducers/platosReducer';
import { SET_MESAS } from '../../Reducers/mesasReducer';
import { SET_RESERVAS } from '../../Reducers/reservasReducer';
import AdminReservasTab from './AdminReservasTab';
import AdminMesasTab from './AdminMesasTab';
import AdminPlatosTab from './AdminPlatosTab';
import AdminResenasTab from './AdminResenasTab';
import './AdminDashboard.css';

/**
 * Componente AdminDashboard:
 * Panel de Administración modularizado por pestañas, con Platos, Mesas y Reservas
 * funcionando 100% desde la Base de Datos MySQL mediante Laravel API + Redux.
 */
export default function AdminDashboard() {
  const [tabActiva, setTabActiva] = useState('reservas');

  const dispatch = useDispatch();
  const listaPlatos = useSelector((state) => state.platos.lista);
  const listaMesas = useSelector((state) => state.mesas.lista);
  const reservas = useSelector((state) => state.reservas.lista);
  const [listaResenas, setListaResenas] = useState(() => obtenerResenas());

  const sincronizarDatosEnVivo = useCallback(() => {
    listarMesasApi()
      .then((data) => dispatch({ type: SET_MESAS, payload: data }))
      .catch(() => {});

    listarReservasApi()
      .then((data) => dispatch({ type: SET_RESERVAS, payload: data }))
      .catch(() => {});
  }, [dispatch]);

  // Precargar Platos, Mesas y Reservas desde MySQL y mantener sincronización en tiempo real
  useEffect(() => {
    listarPlatosApi()
      .then((data) => dispatch({ type: SET_PLATOS, payload: data }))
      .catch(() => {});

    sincronizarDatosEnVivo();

    const intervaloVivo = setInterval(sincronizarDatosEnVivo, 3000);
    window.addEventListener('storage', sincronizarDatosEnVivo);
    window.addEventListener('bloqueo_mesa_actualizado', sincronizarDatosEnVivo);

    return () => {
      clearInterval(intervaloVivo);
      window.removeEventListener('storage', sincronizarDatosEnVivo);
      window.removeEventListener('bloqueo_mesa_actualizado', sincronizarDatosEnVivo);
    };
  }, [dispatch, sincronizarDatosEnVivo]);

  useEffect(() => {
    const sincronizarResenas = () => setListaResenas(obtenerResenas());
    window.addEventListener('sistema_actualizado', sincronizarResenas);
    window.addEventListener('storage', sincronizarResenas);
    return () => {
      window.removeEventListener('sistema_actualizado', sincronizarResenas);
      window.removeEventListener('storage', sincronizarResenas);
    };
  }, []);

  const hoyStr = obtenerFechaLocalISO(0);
  const mananaStr = obtenerFechaLocalISO(1);

  const reservasPendientesHoy = reservas.filter(
    (r) =>
      r.fecha === hoyStr &&
      r.estado !== 'Cancelada' &&
      r.estado !== 'Finalizada'
  );

  const reservasParaManana = reservas.filter(
    (r) => r.fecha === mananaStr && r.estado !== 'Cancelada'
  );

  const totalGarantias = reservas
    .filter((r) => r.estado !== 'Cancelada')
    .reduce((acc, r) => acc + (Number(r.monto) || 0), 0);

  return (
    <div className="admin-layout">
      <header className="admin-header">
        <div className="admin-header-marca">
          <Link to="/">
            <img
              src={LOGO_RESTAURANTE}
              alt={NOMBRE_RESTAURANTE}
              className="admin-header-logo-img"
            />
          </Link>
          <span className="admin-tag-sub">Panel de Administración</span>
        </div>

        <div className="admin-header-acciones">
          <Link to="/" className="btn-volver-sitio">
            <span>Ver Sitio Web Público</span>
          </Link>
        </div>
      </header>

      <div className="admin-metricas-fila">
        <div className="admin-kpi-card">
          <div className="admin-kpi-info">
            <h4>Reservas Pendientes para Hoy</h4>
            <p>{reservasPendientesHoy.length}</p>
            <span className="admin-kpi-sub">Fecha: {hoyStr}</span>
          </div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-info">
            <h4>Garantías / Ingresos Recaudados</h4>
            <p className="acento">S/. {totalGarantias.toFixed(2)}</p>
            <span className="admin-kpi-sub">Recaudación de reservas activas</span>
          </div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-info">
            <h4>Reservas para Mañana</h4>
            <p>{reservasParaManana.length}</p>
            <span className="admin-kpi-sub">Fecha: {mananaStr}</span>
          </div>
        </div>
      </div>

      <main className="admin-cuerpo-contenedor">
        <nav className="admin-tabs-nav" aria-label="Secciones del panel">
          <button
            type="button"
            className={`admin-tab-btn ${tabActiva === 'reservas' ? 'activo' : ''}`}
            onClick={() => setTabActiva('reservas')}
          >
            Listado de Reservas ({reservas.length})
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${tabActiva === 'mesas' ? 'activo' : ''}`}
            onClick={() => setTabActiva('mesas')}
          >
            Mesas & Horarios ({listaMesas.length})
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${tabActiva === 'platos' ? 'activo' : ''}`}
            onClick={() => setTabActiva('platos')}
          >
            Catálogo de Platos ({listaPlatos.length})
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${tabActiva === 'resenas' ? 'activo' : ''}`}
            onClick={() => setTabActiva('resenas')}
          >
            Reseñas ({listaResenas.length})
          </button>
        </nav>

        {tabActiva === 'reservas' && <AdminReservasTab />}

        {tabActiva === 'mesas' && <AdminMesasTab />}

        {tabActiva === 'platos' && <AdminPlatosTab />}

        {tabActiva === 'resenas' && (
          <AdminResenasTab
            listaResenas={listaResenas}
            onActualizar={() => setListaResenas(obtenerResenas())}
          />
        )}
      </main>
    </div>
  );
}
