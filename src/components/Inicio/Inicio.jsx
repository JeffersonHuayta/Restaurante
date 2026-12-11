import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Hero from '../Hero/Hero';
import VitrinaGastronomica from '../Vitrina/VitrinaGastronomica';
import NosotrosSeccion from '../Secciones/NosotrosSeccion';
import ResenasSeccion from '../Secciones/ResenasSeccion';
import ContactoSeccion from '../Secciones/ContactoSeccion';
import Footer from '../Footer/Footer';
import AuthModal from '../Auth/AuthModal';
import MiCuentaModal from '../MiCuenta/MiCuentaModal';
import './Inicio.css';

/**
 * Pantalla de Inicio / Módulo Público Completo:
 * 1. Navbar Superior con enlaces, login/registro y botón "RESERVAR MESA" que redirige a `/reservas`.
 * 2. Hero Section con bienvenida y llamadas a la acción.
 * 3. Vitrina Gastronómica con tabs de categorías y tarjetas de platos.
 * 4. Sección Nosotros con historia, tradición a la leña y concepto.
 * 5. Sección Contacto y ubicación con horario continuo.
 * 6. Footer independiente y completo.
 * 7. Modal de Autenticación (Login & Registro).
 */
export default function Inicio({ usuarioActual: usuarioProp, setUsuarioActual: setUsuarioProp }) {
  const navigate = useNavigate();

  // Estados para el modal de autenticación (Login / Registro)
  const [authModalAbierto, setAuthModalAbierto] = useState(false);
  const [modoAuth, setModoAuth] = useState('login'); // 'login' | 'registro'
  const [usuarioLocal, setUsuarioLocal] = useState(null);

  // Estados para el Módulo de Perfil del Cliente ("Mi Cuenta")
  const [miCuentaAbierto, setMiCuentaAbierto] = useState(false);
  const [pestañaMiCuenta, setPestañaMiCuenta] = useState('reservas');

  const usuarioActual = usuarioProp !== undefined ? usuarioProp : usuarioLocal;
  const setUsuarioActual = setUsuarioProp || setUsuarioLocal;

  // Abrir Mi Cuenta en una pestaña específica ('reservas' | 'datos' | 'preferencias' | 'seguridad')
  const abrirMiCuenta = (pestaña = 'reservas') => {
    setPestañaMiCuenta(pestaña);
    setMiCuentaAbierto(true);
  };

  // Ir a la página dedicada de reservas (/reservas)
  const irAPaginaReservas = () => {
    navigate('/reservas');
  };

  // Al seleccionar un plato desde la vitrina, redirigir a /reservas llevando el plato sugerido
  const manejarSeleccionarPlato = (plato) => {
    navigate('/reservas', { state: { plato } });
  };

  // Abrir modal de autenticación
  const abrirAuth = (modo) => {
    setModoAuth(modo);
    setAuthModalAbierto(true);
  };

  // Cerrar sesión
  const cerrarSesion = () => {
    setUsuarioActual(null);
    setMiCuentaAbierto(false);
  };

  return (
    <div className="pantalla-inicio">
      {/* 1. Navbar Superior en Modo Oscuro */}
      <Navbar
        onAbrirReserva={irAPaginaReservas}
        onAbrirAuth={abrirAuth}
        usuarioActual={usuarioActual}
        onCerrarSesion={cerrarSesion}
        onAbrirMiCuenta={abrirMiCuenta}
      />

      {/* Contenido principal scrolleable */}
      <main>
        {/* 2. Hero Section: Banner principal con llamado a la acción */}
        <Hero onReservarClick={irAPaginaReservas} />

        {/* 3. Vitrina Gastronómica: Tabs de categorías y grilla de platos */}
        <VitrinaGastronomica onSeleccionarPlato={manejarSeleccionarPlato} />

        {/* 4. Sección Nosotros: Concepto y tradición culinaria */}
        <NosotrosSeccion />

        {/* 5. Sección Reseñas: Opiniones de clientes y formulario interactivo */}
        <ResenasSeccion />

        {/* 6. Sección Contacto: Ubicación y horario continuo */}
        <ContactoSeccion />
      </main>

      {/* 6. Footer elegante e independiente */}
      <Footer onAbrirReserva={irAPaginaReservas} />

      {/* 7. Modal de Autenticación (Login / Registro) */}
      <AuthModal
        abierto={authModalAbierto}
        modoInicial={modoAuth}
        onCerrar={() => setAuthModalAbierto(false)}
        onLoginExitoso={(usuario) => setUsuarioActual(usuario)}
      />

      {/* 8. Módulo de Perfil del Cliente ("Mi Cuenta") */}
      <MiCuentaModal
        abierto={miCuentaAbierto}
        pestañaInicial={pestañaMiCuenta}
        onCerrar={() => setMiCuentaAbierto(false)}
        onAbrirReservaNueva={irAPaginaReservas}
      />
    </div>
  );
}
