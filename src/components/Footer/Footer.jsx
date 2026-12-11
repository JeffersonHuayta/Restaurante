import React from 'react';
import { Link } from 'react-router-dom';
import { LOGO_RESTAURANTE, NOMBRE_RESTAURANTE } from '../../data/mesasData';
import { IconoInstagram, IconoFacebook, IconoWhatsApp, IconoTikTok } from '../Common/IconosOficiales';
import './Footer.css';

/**
 * Componente Footer: Pie de página elegante con el logo oficial de Pasajista.
 * Incluye navegación rápida, horarios, contacto y redes sociales.
 */
export default function Footer({ onAbrirReserva }) {
  const scrollHacia = (e, id) => {
    e.preventDefault();
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="pie-pagina-principal">
      <div className="pie-pagina-contenedor">
        <div className="pie-pagina-grilla">
          {/* Columna 1: Marca con Logo Oficial y Redes */}
          <div className="pie-columna-marca">
            <a href="#inicio" className="pie-logo-bloque" onClick={(e) => scrollHacia(e, 'inicio')}>
              <img
                src={LOGO_RESTAURANTE}
                alt={NOMBRE_RESTAURANTE}
                className="pie-logo-imagen"
              />
            </a>
            <p className="pie-descripcion">
              Templo gastronómico en Lima que combina la leña tradicional con la alta cocina contemporánea.
              Experiencias culinarias únicas, reservas en tiempo real y servicio de excelencia.
            </p>
            <div className="pie-redes-sociales">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="pie-red-icono" title="Instagram">
                <IconoInstagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="pie-red-icono" title="Facebook">
                <IconoFacebook size={18} />
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="pie-red-icono" title="WhatsApp">
                <IconoWhatsApp size={18} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="pie-red-icono" title="TikTok">
                <IconoTikTok size={18} />
              </a>
            </div>
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div>
            <h4 className="pie-columna-titulo">Navegación</h4>
            <ul className="pie-lista-enlaces">
              <li>
                <a href="#inicio" className="pie-enlace" onClick={(e) => scrollHacia(e, 'inicio')}>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#vitrina-gastronomica" className="pie-enlace" onClick={(e) => scrollHacia(e, 'vitrina-gastronomica')}>
                  Nuestra Carta
                </a>
              </li>
              <li>
                <a href="#nosotros" className="pie-enlace" onClick={(e) => scrollHacia(e, 'nosotros')}>
                  Nuestra Historia
                </a>
              </li>
              <li>
                <a href="#resenas" className="pie-enlace" onClick={(e) => scrollHacia(e, 'resenas')}>
                  Reseñas de Clientes
                </a>
              </li>
              <li>
                <a href="#contacto" className="pie-enlace" onClick={(e) => scrollHacia(e, 'contacto')}>
                  Ubicación & Contacto
                </a>
              </li>
              {onAbrirReserva && (
                <li>
                  <button
                    type="button"
                    className="pie-enlace pie-enlace-acento"
                    onClick={onAbrirReserva}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    Reservar una Mesa
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Columna 3: Horarios de Atención */}
          <div>
            <h4 className="pie-columna-titulo">Horario de Atención</h4>
            <ul className="pie-datos-lista">
              <li className="pie-dato-item">
                <span className="pie-dato-icono">🕒</span>
                <div>
                  <strong style={{ color: '#111827' }}>Horario Continuo</strong><br />
                  Lunes a Domingo<br />
                  12:00 pm – 11:00 pm
                </div>
              </li>
            </ul>
          </div>

          {/* Columna 4: Ubicación y Panel Admin */}
          <div>
            <h4 className="pie-columna-titulo">Visítanos</h4>
            <ul className="pie-datos-lista">
              <li className="pie-dato-item">
                <span className="pie-dato-icono">📍</span>
                <div>
                  Av. El Golf 450, San Isidro<br />
                  Lima 15073, Perú
                </div>
              </li>
              <li className="pie-dato-item">
                <span className="pie-dato-icono">📞</span>
                <div>
                  +51 (01) 489-7200<br />
                  WhatsApp: +51 987 654 321
                </div>
              </li>
              <li>
                <Link to="/admin" className="pie-badge-admin">
                  <span>Panel de Administración</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="pie-barra-inferior">
          <span>© {new Date().getFullYear()} {NOMBRE_RESTAURANTE} Alta Gastronomía SAC. Todos los derechos reservados.</span>
          <div className="pie-legales-enlaces">
            <a href="#politicas" className="pie-enlace-legal">Políticas de Privacidad</a>
            <a href="#terminos" className="pie-enlace-legal">Términos del Servicio</a>
            <a href="#reclamaciones" className="pie-enlace-legal">Libro de Reclamaciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
