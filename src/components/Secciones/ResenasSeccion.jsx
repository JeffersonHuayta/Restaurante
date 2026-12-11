import React, { useState, useEffect } from 'react';
import { obtenerResenas, agregarResenaSistema } from '../../data/mesasData';
import './ResenasSeccion.css';

/**
 * Componente ResenasSeccion:
 * Muestra las valoraciones de los clientes e incluye un formulario interactivo
 * para que los visitantes puedan agregar su propia reseña en tiempo real.
 * Se sincroniza automáticamente con el Panel de Administración.
 */
export default function ResenasSeccion() {
  const [resenas, setResenas] = useState(() => obtenerResenas());
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensajeExito, setMensajeExito] = useState(false);

  // Campos del formulario
  const [nombre, setNombre] = useState('');
  const [calificacion, setCalificacion] = useState(5);
  const [comentario, setComentario] = useState('');

  // Escuchar actualizaciones en tiempo real
  useEffect(() => {
    const actualizar = () => {
      setResenas(obtenerResenas());
    };
    window.addEventListener('sistema_actualizado', actualizar);
    window.addEventListener('storage', actualizar);
    return () => {
      window.removeEventListener('sistema_actualizado', actualizar);
      window.removeEventListener('storage', actualizar);
    };
  }, []);

  const manejarEnvioResena = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !comentario.trim()) {
      alert('Por favor completa tu nombre y tu comentario.');
      return;
    }

    const nuevaResena = {
      id: Date.now(),
      nombre: nombre.trim(),
      calificacion: Number(calificacion),
      fecha: new Date().toISOString().split('T')[0],
      comentario: comentario.trim()
    };

    agregarResenaSistema(nuevaResena);
    setNombre('');
    setComentario('');
    setCalificacion(5);
    setMostrarFormulario(false);
    setMensajeExito(true);

    setTimeout(() => {
      setMensajeExito(false);
    }, 4000);
  };

  // Promedio de calificación
  const promedio = resenas.length > 0
    ? (resenas.reduce((acc, r) => acc + r.calificacion, 0) / resenas.length).toFixed(1)
    : '5.0';

  return (
    <section className="seccion-resenas" id="resenas">
      <div className="resenas-contenedor">
        {/* Encabezado */}
        <div className="resenas-encabezado">
          <span className="resenas-etiqueta">Experiencias de Nuestros Clientes</span>
          <h2 className="resenas-titulo">Lo Que Dicen Quienes Nos Visitan</h2>
          <p className="resenas-subtitulo">
            Cada visita es una historia de sabor y servicio. Comparte tu opinión o descubre la experiencia de otros comensales.
          </p>

          <div className="resenas-barra-accion">
            <div className="resenas-promedio-badge">
              <span className="resenas-promedio-num">{promedio}</span>
              <div>
                <div className="resenas-estrellas-oro">★★★★★</div>
                <small className="resenas-total-votos">Basado en {resenas.length} opiniones</small>
              </div>
            </div>

            <button
              type="button"
              className="btn-abrir-formulario-resena"
              onClick={() => setMostrarFormulario(!mostrarFormulario)}
            >
              {mostrarFormulario ? 'Cerrar Formulario' : 'Escribir una Reseña'}
            </button>
          </div>
        </div>

        {/* Mensaje de confirmación al publicar */}
        {mensajeExito && (
          <div className="resenas-alerta-exito">
            ¡Muchas gracias por tu reseña! Ha sido publicada y registrada en el sistema.
          </div>
        )}

        {/* Formulario para agregar una nueva reseña */}
        {mostrarFormulario && (
          <form className="resenas-formulario-card" onSubmit={manejarEnvioResena}>
            <h3 className="resenas-form-titulo">Comparte tu Experiencia</h3>

            <div className="resenas-form-grilla">
              <div className="resenas-campo">
                <label className="resenas-label">Tu Nombre *</label>
                <input
                  type="text"
                  placeholder="Ej. Valeria Contreras"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="resenas-input"
                  required
                />
              </div>

              <div className="resenas-campo">
                <label className="resenas-label">Calificación (Estrellas) *</label>
                <select
                  value={calificacion}
                  onChange={(e) => setCalificacion(Number(e.target.value))}
                  className="resenas-select"
                >
                  <option value={5}>★★★★★ Excelente (5/5)</option>
                  <option value={4}>★★★★☆ Muy Bueno (4/5)</option>
                  <option value={3}>★★★☆☆ Bueno (3/5)</option>
                  <option value={2}>★★☆☆☆ Regular (2/5)</option>
                  <option value={1}>★☆☆☆☆ A mejorar (1/5)</option>
                </select>
              </div>
            </div>

            <div className="resenas-campo">
              <label className="resenas-label">Tu Opinión o Comentario *</label>
              <textarea
                rows="3"
                placeholder="Cuéntanos qué te parecieron los platos, la atención y el ambiente..."
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                className="resenas-textarea"
                required
              />
            </div>

            <div className="resenas-form-botones">
              <button
                type="button"
                className="btn-cancelar-resena"
                onClick={() => setMostrarFormulario(false)}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-publicar-resena"
              >
                Publicar Reseña
              </button>
            </div>
          </form>
        )}

        {/* Grilla de Reseñas */}
        <div className="resenas-grilla">
          {resenas.map((r) => (
            <article key={r.id} className="resena-tarjeta">
              <div className="resena-tarjeta-header">
                <div>
                  <h4 className="resena-autor">{r.nombre}</h4>
                  <span className="resena-fecha">{r.fecha}</span>
                </div>
                <div className="resena-estrellas">
                  {'★'.repeat(r.calificacion)}{'☆'.repeat(5 - r.calificacion)}
                </div>
              </div>
              <p className="resena-comentario">"{r.comentario}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

