import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LOGO_RESTAURANTE } from '../../data/mesasData';
import './Navbar.css';

/**
 * Componente Navbar: Barra de navegación superior con el logo oficial de Paisajista.
 * Incluye enlaces a secciones (Inicio, Carta, Nosotros, Reseñas, Contacto),
 * Avatar/Nombre del usuario con menú desplegable ('Mi Cuenta' y 'Cerrar Sesión')
 * y botón 'RESERVAR MESA'.
 */
export default function Navbar({
  onAbrirReserva,
  onAbrirAuth,
  usuarioActual,
  onCerrarSesion,
  onAbrirMiCuenta
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [dropdownUsuarioAbierto, setDropdownUsuarioAbierto] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const clickFuera = (e) => {
      if (!e.target.closest('.usuario-dropdown-contenedor')) {
        setDropdownUsuarioAbierto(false);
      }
    };
    document.addEventListener('click', clickFuera);
    return () => document.removeEventListener('click', clickFuera);
  }, []);

  // Iniciales del usuario para el avatar
  const iniciales = usuarioActual?.nombre
    ? usuarioActual.nombre
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  // Navegar a una sección del inicio
  const handleNavegacion = (e, seccionId) => {
    e.preventDefault();
    setMenuAbierto(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const elemento = document.getElementById(seccionId);
        if (elemento) {
          elemento.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    const elemento = document.getElementById(seccionId);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const irALogin = () => {
    setMenuAbierto(false);
    if (onAbrirAuth) {
      onAbrirAuth('login');
    } else {
      navigate('/login');
    }
  };

  const irAReservas = () => {
    setMenuAbierto(false);
    if (onAbrirReserva) {
      onAbrirReserva();
    } else {
      navigate('/reservas');
    }
  };

  return (
    <header className="barra-navegacion">
      <div className="barra-contenedor">
        {/* Logo Oficial del Restaurante */}
        <a
          href="#inicio"
          className="logo-marca"
          onClick={(e) => handleNavegacion(e, 'inicio')}
        >
          <img
            src={LOGO_RESTAURANTE}
            alt="Paisajista Logo"
            className="logo-imagen-navbar"
          />
        </a>

        {/* Enlaces de navegación */}
        <nav>
          <ul className={`navegacion-menu ${menuAbierto ? 'navegacion-menu-abierto' : ''}`}>
            <li>
              <a
                href="#inicio"
                className="enlace-navegacion"
                onClick={(e) => handleNavegacion(e, 'inicio')}
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#vitrina-gastronomica"
                className="enlace-navegacion"
                onClick={(e) => handleNavegacion(e, 'vitrina-gastronomica')}
              >
                Carta
              </a>
            </li>
            <li>
              <a
                href="#nosotros"
                className="enlace-navegacion"
                onClick={(e) => handleNavegacion(e, 'nosotros')}
              >
                Nosotros
              </a>
            </li>
            <li>
              <a
                href="#resenas"
                className="enlace-navegacion"
                onClick={(e) => handleNavegacion(e, 'resenas')}
              >
                Reseñas
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                className="enlace-navegacion"
                onClick={(e) => handleNavegacion(e, 'contacto')}
              >
                Contacto
              </a>
            </li>

            {/* Acciones en el menú móvil cuando está abierto */}
            <li className="item-acciones-movil">
              {!usuarioActual ? (
                <div className="acciones-movil-bloque">
                  <button
                    type="button"
                    className="boton-navbar-auth"
                    onClick={irALogin}
                  >
                    Iniciar Sesión
                  </button>
                </div>
              ) : (
                <div className="usuario-movil-info">
                  <div className="usuario-movil-perfil">
                    <span className="usuario-avatar-circulo">{iniciales}</span>
                    <div className="usuario-movil-textos">
                      <span className="usuario-badge">{usuarioActual.nombre}</span>
                      <small className="usuario-movil-email">{usuarioActual.email}</small>
                    </div>
                  </div>
                  <div className="usuario-movil-botones">
                    <button
                      type="button"
                      className="boton-navbar-micuenta-movil"
                      onClick={() => {
                        setMenuAbierto(false);
                        onAbrirMiCuenta && onAbrirMiCuenta('reservas');
                      }}
                    >
                      Mi Cuenta
                    </button>
                    <button
                      type="button"
                      className="boton-navbar-salir-movil"
                      onClick={() => {
                        setMenuAbierto(false);
                        onCerrarSesion && onCerrarSesion();
                      }}
                    >
                      Cerrar Sesión
                    </button>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </nav>

        {/* Acciones del Navbar (Desktop) */}
        <div className="navegacion-acciones">
          {/* Bloque de Autenticación: Si no hay usuario -> Iniciar Sesión. Si hay usuario -> Avatar/Nombre con Dropdown */}
          {!usuarioActual ? (
            <div className="auth-botones-escritorio">
              <button
                type="button"
                className="boton-navbar-auth"
                onClick={irALogin}
              >
                Iniciar Sesión
              </button>
            </div>
          ) : (
            <div className="usuario-dropdown-contenedor">
              <button
                type="button"
                className="usuario-trigger-btn"
                onClick={() => setDropdownUsuarioAbierto(!dropdownUsuarioAbierto)}
                aria-expanded={dropdownUsuarioAbierto}
              >
                <span className="usuario-avatar-circulo">{iniciales}</span>
                <span className="usuario-nombre-texto">
                  {usuarioActual.nombre.split(' ')[0]}
                </span>
                <span className="usuario-flecha-indicador">▾</span>
              </button>

              {dropdownUsuarioAbierto && (
                <div className="usuario-dropdown-menu">
                  <div className="usuario-dropdown-header">
                    <span className="dropdown-nombre">{usuarioActual.nombre}</span>
                    <span className="dropdown-email">{usuarioActual.email}</span>
                  </div>
                  <div className="dropdown-separador"></div>
                  <button
                    type="button"
                    className="dropdown-item-btn"
                    onClick={() => {
                      setDropdownUsuarioAbierto(false);
                      onAbrirMiCuenta && onAbrirMiCuenta('reservas');
                    }}
                  >
                    Mi Cuenta
                  </button>
                  <button
                    type="button"
                    className="dropdown-item-btn dropdown-item-salir"
                    onClick={() => {
                      setDropdownUsuarioAbierto(false);
                      onCerrarSesion && onCerrarSesion();
                    }}
                  >
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Botón principal: RESERVAR MESA */}
          <button
            type="button"
            className="boton-navbar-reservar"
            onClick={irAReservas}
          >
            <span>RESERVAR MESA</span>
          </button>

          {/* Botón alternador para móviles */}
          <button
            type="button"
            className="boton-menu-movil"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label="Abrir menú de navegación"
          >
            {menuAbierto ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>
    </header>
  );
}
