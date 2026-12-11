import React from 'react';
import './CategoriasTabs.css';

/**
 * Componente CategoriasTabs: Pestañas interactivas de filtrado gastronómico.
 * Permite cambiar entre Especialidades del Chef, Entradas, Platos de Fondo, Postres y Bebidas.
 */
export default function CategoriasTabs({ categorias, categoriaActiva, onSeleccionarCategoria, platos }) {
  // Función auxiliar para contar cuántos platos pertenecen a cada pestaña
  const obtenerConteo = (categoriaId) => {
    if (!platos) return 0;
    if (categoriaId === 'especialidades') {
      return platos.filter((p) => p.esEspecialidad || p.categoria === 'especialidades').length;
    }
    return platos.filter((p) => p.categoria === categoriaId).length;
  };

  return (
    // Contenedor horizontal responsivo
    <nav className="contenedor-tabs" aria-label="Categorías de la carta">
      <div className="lista-tabs" role="tablist">
        {categorias.map((cat) => {
          const estaActivo = categoriaActiva === cat.id;
          const conteo = obtenerConteo(cat.id);

          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={estaActivo}
              className={`tab-boton ${estaActivo ? 'tab-boton-activo' : ''}`}
              onClick={() => onSeleccionarCategoria(cat.id)}
            >
              <span className="tab-texto">{cat.label}</span>
              <span className="tab-contador">{conteo}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
