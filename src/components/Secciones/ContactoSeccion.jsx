import React from 'react';
import './ContactoSeccion.css';

/**
 * Componente ContactoSeccion: Muestra las tarjetas con información de ubicación,
 * teléfono de reservas, horarios y correo de eventos.
 */
export default function ContactoSeccion() {
  return (
    <section className="seccion-contacto" id="contacto">
      <div className="contacto-contenedor">
        {/* Encabezado */}
        <div className="contacto-encabezado">
          <span className="contacto-etiqueta">¿Dónde Encontrarnos?</span>
          <h2 className="contacto-titulo">Visítanos y Vive la Experiencia</h2>
          <p className="contacto-subtitulo">
            Estamos ubicados en una zona privilegiada con estacionamiento privado y servicio de valet parking.
          </p>
        </div>

        {/* Tarjetas informativas de contacto */}
        <div className="contacto-grilla">
          <div className="tarjeta-contacto">
            <div className="tarjeta-contacto-icono" aria-hidden="true">📍</div>
            <h3 className="tarjeta-contacto-titulo">Nuestra Dirección</h3>
            <p className="tarjeta-contacto-texto">
              Av. El Golf 450, San Isidro<br />
              Lima, Perú
            </p>
          </div>

          <div className="tarjeta-contacto">
            <div className="tarjeta-contacto-icono" aria-hidden="true">📞</div>
            <h3 className="tarjeta-contacto-titulo">Central de Reservas</h3>
            <p className="tarjeta-contacto-texto">
              +51 (01) 489-7200<br />
              WhatsApp: +51 987 654 321
            </p>
          </div>

          <div className="tarjeta-contacto">
            <div className="tarjeta-contacto-icono" aria-hidden="true">🕒</div>
            <h3 className="tarjeta-contacto-titulo">Horario de Atención</h3>
            <p className="tarjeta-contacto-texto">
              Lunes a Domingo<br />
              12:00 pm – 11:00 pm (Continuo)
            </p>
          </div>

          <div className="tarjeta-contacto">
            <div className="tarjeta-contacto-icono" aria-hidden="true">✉️</div>
            <h3 className="tarjeta-contacto-titulo">Atención y Eventos</h3>
            <p className="tarjeta-contacto-texto">
              reservas@pasajista.pe<br />
              eventos@pasajista.pe
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
