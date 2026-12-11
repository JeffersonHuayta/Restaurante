import React from 'react';
import './Hero.css';

/**
 * Componente Hero: Banner principal de bienvenida para el restaurante.
 * Incluye imagen de fondo, mensaje principal, llamada a la acción "Reservar Mesa"
 * y acceso directo a la vitrina gastronómica.
 */
export default function Hero({ onReservarClick }) {
  // Manejador del clic en el botón de reservar
  const manejarReserva = () => {
    if (onReservarClick) {
      onReservarClick();
    } else {
      // Desplazamiento suave o alerta indicando la siguiente fase
      const seccionVitrina = document.getElementById('vitrina-gastronomica');
      if (seccionVitrina) {
        seccionVitrina.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    // Sección principal del Hero
    <header className="banner-principal" id="inicio">
      {/* Capa de contraste para oscurecer el fondo */}
      <div className="banner-superposicion" />

      {/* Contenido textual y botones de acción */}
      <div className="banner-contenedor">
        {/* Etiqueta distintiva */}
        <span className="banner-etiqueta">
          ✨ Experiencia Gastronómica Exclusiva
        </span>

        {/* Título principal con énfasis visual */}
        <h1 className="banner-titulo">
          El Arte del Buen Comer en <span className="banner-titulo-acento">Cada Plato</span>
        </h1>

        {/* Descripción breve de la propuesta culinaria */}
        <p className="banner-descripcion">
          Ingredientes selectos, tradición culinaria e innovación para deleitar tus sentidos. 
          Descubre nuestra carta y asegura tu mesa para una velada inolvidable.
        </p>

        {/* Botones de acción */}
        <div className="banner-botones">
          <button 
            type="button" 
            className="boton-reservar" 
            onClick={manejarReserva}
          >
            Reservar Mesa
          </button>
          
          <a href="#vitrina-gastronomica" className="boton-ver-carta">
            Ver Carta
          </a>
        </div>

        {/* Datos adicionales de interés rápido */}
        <div className="banner-detalles">
          <div className="banner-detalle-item">
            <span className="banner-detalle-icono">🕒</span>
            <span>Lun - Dom: 12:30 pm a 11:00 pm</span>
          </div>
          <div className="banner-detalle-item">
            <span className="banner-detalle-icono">📍</span>
            <span>Av. El Golf 450, San Isidro</span>
          </div>
          <div className="banner-detalle-item">
            <span className="banner-detalle-icono">⭐</span>
            <span>4.9 / 5 (Más de 500 reseñas)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
