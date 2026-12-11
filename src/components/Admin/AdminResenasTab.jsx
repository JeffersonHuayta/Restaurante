import React from 'react';

/**
 * Pestaña 4 del Panel Admin: Opiniones y Reseñas de Clientes.
 */
export default function AdminResenasTab({ listaResenas, onActualizar }) {
  return (
    <div className="admin-seccion-panel">
      <div className="admin-panel-cabecera">
        <div>
          <h3 className="admin-panel-titulo">Opiniones y Reseñas de Clientes</h3>
          <p className="admin-panel-subtitulo">
            Monitorea las valoraciones recibidas a través de la web pública.
          </p>
        </div>

        <button
          type="button"
          className="btn-accion-tabla"
          onClick={onActualizar}
        >
          Actualizar
        </button>
      </div>

      <div className="admin-tabla-wrapper">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Calificación</th>
              <th>Fecha</th>
              <th>Comentario</th>
            </tr>
          </thead>
          <tbody>
            {listaResenas.length === 0 ? (
              <tr>
                <td colSpan="4" className="admin-tabla-vacia">
                  <strong className="admin-vacia-titulo">
                    No hay reseñas registradas por el momento.
                  </strong>
                </td>
              </tr>
            ) : (
              listaResenas.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong className="admin-texto-blanco">{r.nombre}</strong>
                  </td>
                  <td>
                    <span className="admin-texto-dorado">
                      {'★'.repeat(r.calificacion)} ({r.calificacion}/5)
                    </span>
                  </td>
                  <td>{r.fecha}</td>
                  <td>
                    <p className="admin-comentario-resena">"{r.comentario}"</p>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

