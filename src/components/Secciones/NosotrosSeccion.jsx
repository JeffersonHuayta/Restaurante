import React from 'react';
import './NosotrosSeccion.css';

/**
 * Componente NosotrosSeccion: Muestra la historia, valores y concepto del restaurante.
 * Diseñado con temática oscura elegante y grid responsivo.
 */
export default function NosotrosSeccion() {
  return (
    <section className="seccion-nosotros" id="nosotros">
      <div className="nosotros-contenedor">
        {/* Bloque textual descriptivo */}
        <div className="nosotros-texto-bloque">
          <span className="nosotros-etiqueta">Nuestra Tradición</span>
          <h2 className="nosotros-titulo">Pasión por la Gastronomía Auténtica</h2>
          <p className="nosotros-descripcion">
            Nacimos con la vocación de rendir homenaje a la inmensa riqueza culinaria del Perú,
            fusionando técnicas ancestrales de cocción a la leña con la delicadeza de la alta cocina contemporánea.
          </p>
          <p className="nosotros-descripcion">
            Cada corte, marinado y reducción es supervisado directamente por nuestro chef ejecutivo, 
            garantizando que cada visita sea un viaje memorable para tus sentidos.
          </p>

          {/* Tarjetas de valores */}
          <div className="nosotros-puntos">
            <div className="nosotros-punto">
              <span className="nosotros-punto-icono">🔥</span>
              <div className="nosotros-punto-titulo">Cocción a la Brasa</div>
              <p className="nosotros-punto-texto">Leña de quebracho y aromas ahumados únicos.</p>
            </div>

            <div className="nosotros-punto">
              <span className="nosotros-punto-icono">🌱</span>
              <div className="nosotros-punto-titulo">Insumos 100% Orgánicos</div>
              <p className="nosotros-punto-texto">Proveedores locales certificados de alta calidad.</p>
            </div>
          </div>
        </div>

        {/* Bloque visual con imagen y distintivo flotante */}
        <div className="nosotros-imagen-bloque">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
            alt="Ambiente del Restaurante Pasajista"
            className="nosotros-imagen-principal"
            loading="lazy"
          />
          <div className="nosotros-experiencia-flotante">
            <span className="nosotros-experiencia-numero">+12</span>
            <span className="nosotros-experiencia-etiqueta">
              Años de Excelencia<br />Culinaria en Lima
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
