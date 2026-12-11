import React from 'react';
import './TarjetaPlato.css';

/**
 * Componente TarjetaPlato: Representa un plato individual dentro de la vitrina.
 * Muestra foto, nombre, descripción breve, precio en Soles (S/.) y badge si es especialidad.
 */
export default function TarjetaPlato({ plato, onPedirClick }) {
  const { nombre, descripcion, precio, imagen, esEspecialidad, tiempoPreparacion } = plato;

  // Formateador de moneda en Soles Peruanos (S/.)
  const precioFormateado = `S/. ${Number(precio).toFixed(2)}`;

  return (
    <article className="tarjeta-plato">
      {/* Contenedor de la fotografía y badges */}
      <div className="tarjeta-plato-imagen-contenedor">
        <img
          src={imagen}
          alt={nombre}
          className="tarjeta-plato-imagen"
          loading="lazy"
        />

        {/* Badge visual para "Especialidad del Chef" */}
        {esEspecialidad && (
          <span className="tarjeta-plato-badge">
            ⭐ Especialidad del Chef
          </span>
        )}

        {/* Tiempo estimado de preparación opcional */}
        {tiempoPreparacion && (
          <span className="tarjeta-plato-tiempo">
            ⏱️ {tiempoPreparacion}
          </span>
        )}
      </div>

      {/* Cuerpo descriptivo del plato */}
      <div className="tarjeta-plato-cuerpo">
        <h3 className="tarjeta-plato-titulo">{nombre}</h3>
        <p className="tarjeta-plato-descripcion">{descripcion}</p>

        {/* Pie de tarjeta con precio y acción */}
        <div className="tarjeta-plato-pie">
          <div className="tarjeta-plato-precio-bloque">
            <span className="tarjeta-plato-precio-etiqueta">Precio</span>
            <span className="tarjeta-plato-precio">{precioFormateado}</span>
          </div>

          <button
            type="button"
            className="tarjeta-plato-boton"
            onClick={() => onPedirClick && onPedirClick(plato)}
            title="Seleccionar para mi reserva"
          >
            Reservar
          </button>
        </div>
      </div>
    </article>
  );
}
