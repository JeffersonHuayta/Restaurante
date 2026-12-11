import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LOGO_RESTAURANTE, NOMBRE_RESTAURANTE, CLIENTES_FRECUENTES_DNI } from '../../data/mesasData';
import { obtenerPerfilCliente, guardarPerfilCliente } from '../../data/clienteData';
import { IconoGoogle, IconoFacebookAuth } from '../Common/IconosOficiales';
import './AuthModal.css';

/**
 * Componente AuthModal:
 * Ventana modal para Inicio de Sesión y Registro con el logo oficial de Pasajista.
 * Incluye botón pequeño 'Admin' en el login para entrar al panel de administrador.
 */
export default function AuthModal({ abierto, modoInicial = 'login', onCerrar, onLoginExitoso }) {
  const [modo, setModo] = useState(modoInicial); // 'login' | 'registro'
  const navigate = useNavigate();

  // Estados del formulario
  const [identificador, setIdentificador] = useState(''); // Email o DNI
  const [password, setPassword] = useState('');
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [telefono, setTelefono] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  if (!abierto) return null;

  const manejarSubmit = (e) => {
    e.preventDefault();
    setCargando(true);

    setTimeout(() => {
      setCargando(false);
      const perfilBase = obtenerPerfilCliente();

      let usuarioLogueado;
      if (modo === 'login') {
        const clienteRegistrado = CLIENTES_FRECUENTES_DNI[identificador];
        if (clienteRegistrado) {
          usuarioLogueado = {
            ...perfilBase,
            nombre: clienteRegistrado.nombreCompleto,
            email: clienteRegistrado.email,
            dni: clienteRegistrado.dni,
            telefono: clienteRegistrado.telefono
          };
        } else {
          usuarioLogueado = {
            ...perfilBase,
            nombre: identificador.includes('@') ? (identificador.split('@')[0].replace('.', ' ')) : perfilBase.nombre,
            email: identificador.includes('@') ? identificador : perfilBase.email,
            dni: !identificador.includes('@') && identificador.length >= 8 ? identificador : perfilBase.dni
          };
        }
      } else {
        usuarioLogueado = {
          ...perfilBase,
          nombre: nombreCompleto || perfilBase.nombre,
          email: identificador.includes('@') ? identificador : perfilBase.email,
          dni: !identificador.includes('@') && identificador.length >= 8 ? identificador : perfilBase.dni
        };
      }

      guardarPerfilCliente(usuarioLogueado);

      if (onLoginExitoso) {
        onLoginExitoso(usuarioLogueado);
      }
      onCerrar();
    }, 800);
  };

  const manejarSocialLogin = (red) => {
    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      const perfilBase = obtenerPerfilCliente();
      const usuarioSocial = {
        ...perfilBase,
        nombre: perfilBase.nombre || `Usuario ${red}`,
        email: perfilBase.email || `usuario.${red.toLowerCase()}@ejemplo.com`,
        dni: perfilBase.dni || '71234567'
      };
      guardarPerfilCliente(usuarioSocial);

      if (onLoginExitoso) {
        onLoginExitoso(usuarioSocial);
      }
      onCerrar();
    }, 600);
  };

  const irAlPanelAdmin = () => {
    onCerrar();
    navigate('/admin');
  };

  return (
    <div className="modal-auth-fondo" role="dialog" aria-modal="true">
      <div className="modal-auth-contenedor">
        {/* Botón cerrar */}
        <button
          type="button"
          className="modal-auth-cerrar"
          onClick={onCerrar}
          aria-label="Cerrar modal"
        >
          ✕
        </button>

        {/* Encabezado con Logo Oficial */}
        <div className="modal-auth-encabezado">
          <img
            src={LOGO_RESTAURANTE}
            alt={NOMBRE_RESTAURANTE}
            className="modal-auth-logo-img"
          />
          <h3 className="modal-auth-titulo">
            {modo === 'login' ? `Bienvenido a ${NOMBRE_RESTAURANTE}` : 'Crea tu Cuenta Gourmet'}
          </h3>
          <p className="modal-auth-subtitulo">
            {modo === 'login'
              ? 'Accede para gestionar tus reservas y preferencias'
              : 'Únete para reservar con beneficios preferenciales'}
          </p>
        </div>

        {/* Selector de Pestañas Login / Registro */}
        <div className="modal-auth-tabs">
          <button
            type="button"
            className={`modal-auth-tab-btn ${modo === 'login' ? 'activo' : ''}`}
            onClick={() => setModo('login')}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            className={`modal-auth-tab-btn ${modo === 'registro' ? 'activo' : ''}`}
            onClick={() => setModo('registro')}
          >
            Registrarse
          </button>
        </div>

        {/* Botones Sociales Maquetados con Logos Oficiales */}
        <div className="modal-auth-sociales">
          <button
            type="button"
            className="btn-social"
            onClick={() => manejarSocialLogin('Google')}
          >
            <IconoGoogle size={18} />
            <span>
              {modo === 'login' ? 'Iniciar sesión con Google' : 'Registrarse con Google'}
            </span>
          </button>

          <button
            type="button"
            className="btn-social"
            onClick={() => manejarSocialLogin('Facebook')}
          >
            <IconoFacebookAuth size={18} />
            <span>
              {modo === 'login' ? 'Iniciar sesión con Facebook' : 'Registrarse con Facebook'}
            </span>
          </button>
        </div>

        <div className="modal-auth-separador">o con tu cuenta</div>

        {/* Formulario Tradicional */}
        <form className="modal-auth-formulario" onSubmit={manejarSubmit}>
          {modo === 'registro' && (
            <>
              <div className="auth-campo-grupo">
                <label className="auth-etiqueta">Nombres y Apellidos</label>
                <input
                  type="text"
                  placeholder="Ej. Carlos Mendoza"
                  value={nombreCompleto}
                  onChange={(e) => setNombreCompleto(e.target.value)}
                  className="auth-input"
                  required
                />
              </div>

              <div className="auth-campo-grupo">
                <label className="auth-etiqueta">Teléfono / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="Ej. 987654321"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="auth-input"
                  required
                />
              </div>
            </>
          )}

          <div className="auth-campo-grupo">
            <label className="auth-etiqueta">Correo Electrónico o DNI</label>
            <input
              type="text"
              placeholder="correo@ejemplo.com o DNI de 8 dígitos"
              value={identificador}
              onChange={(e) => setIdentificador(e.target.value)}
              className="auth-input"
              required
            />
          </div>

          <div className="auth-campo-grupo">
            <label className="auth-etiqueta">Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="auth-input"
              required
            />
          </div>

          {modo === 'registro' && (
            <div className="auth-campo-grupo">
              <label className="auth-etiqueta">Confirmar Contraseña</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="auth-input"
                required
              />
            </div>
          )}

          {modo === 'login' && (
            <div className="auth-opciones-fila">
              <label className="auth-recordarme">
                <input type="checkbox" defaultChecked />
                <span>Recordarme</span>
              </label>
              <a href="#recuperar" className="auth-olvido-clave" onClick={(e) => { e.preventDefault(); alert('Se enviará un enlace de recuperación a tu correo.'); }}>
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          )}

          <button
            type="submit"
            className="btn-auth-submit"
            disabled={cargando}
          >
            {cargando
              ? 'Procesando...'
              : (modo === 'login' ? 'Ingresar a mi Cuenta' : 'Crear mi Cuenta')}
          </button>

          {/* Botón pequeño Admin para ingresar al panel de administración */}
          {modo === 'login' && (
            <div className="auth-admin-fila">
              <span className="auth-admin-texto">¿Eres administrador?</span>
              <button
                type="button"
                className="btn-auth-admin"
                onClick={irAlPanelAdmin}
                title="Acceder al Panel de Control de Administración"
              >
                Admin
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
