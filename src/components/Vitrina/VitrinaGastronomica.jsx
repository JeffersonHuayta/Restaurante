import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CategoriasTabs from './CategoriasTabs';
import TarjetaPlato from './TarjetaPlato';
import { CATEGORIAS } from '../../data/platosData';
import { listarPlatosApi } from '../../services/platosApi';
import { PLATOS_LOADING, SET_PLATOS, PLATOS_ERROR } from '../../Reducers/platosReducer';
import './VitrinaGastronomica.css';

/**
 * Componente VitrinaGastronomica:
 * Consume el catálogo de platos directamente desde la base de datos MySQL
 * mediante Laravel API y Redux, mostrando únicamente los platos con estado Activo (1).
 */
export default function VitrinaGastronomica({ onSeleccionarPlato }) {
  const dispatch = useDispatch();
  const { lista, loading, error } = useSelector((state) => state.platos);
  const [categoriaActiva, setCategoriaActiva] = useState('especialidades');

  // Cargar catálogo en vivo desde MySQL al montar la vitrina
  useEffect(() => {
    dispatch({ type: PLATOS_LOADING, payload: true });
    listarPlatosApi()
      .then((data) => {
        dispatch({ type: SET_PLATOS, payload: data });
      })
      .catch((err) => {
        dispatch({ type: PLATOS_ERROR, payload: err.message });
      });
  }, [dispatch]);

  // Mostrar en la web pública únicamente los platos Activos (estadoplato === 1)
  const platosActivos = lista.filter((p) => Number(p.estadoplato) === 1);

  // Filtrado por categoría activa de la web
  const platosFiltrados = platosActivos.filter((plato) => {
    if (categoriaActiva === 'especialidades') {
      return plato.esEspecialidad === true || plato.categoria === 'especialidades';
    }
    return plato.categoria === categoriaActiva;
  });

  const categoriaInfo = CATEGORIAS.find((c) => c.id === categoriaActiva);

  return (
    <section className="vitrina-seccion" id="vitrina-gastronomica">
      <div className="vitrina-contenedor">
        <div className="vitrina-encabezado">
          <span className="vitrina-subtitulo-tag">Nuestra Carta</span>
          <h2 className="vitrina-titulo">Vitrina Gastronómica</h2>
          <p className="vitrina-descripcion">
            Explora una selección de nuestras mejores creaciones culinarias,
            elaboradas al momento con productos frescos y técnica de autor.
          </p>
        </div>

        <CategoriasTabs
          categorias={CATEGORIAS}
          categoriaActiva={categoriaActiva}
          onSeleccionarCategoria={setCategoriaActiva}
          platos={platosActivos}
        />

        <div className="vitrina-resumen-barra">
          <span className="vitrina-conteo-texto">
            Mostrando <strong className="vitrina-conteo-numero">{platosFiltrados.length}</strong> plato(s) en{' '}
            <strong>{categoriaInfo ? categoriaInfo.label : ''}</strong>
          </span>

          {categoriaActiva === 'especialidades' && (
            <span className="vitrina-nota-especialidad">
              ⭐ Platos recomendados personalmente por nuestro Chef Ejecutivo
            </span>
          )}
        </div>

        {loading && platosActivos.length === 0 ? (
          <div className="vitrina-vacio">
            <p className="vitrina-vacio-texto">Cargando nuestra carta desde el servidor...</p>
          </div>
        ) : error && platosActivos.length === 0 ? (
          <div className="vitrina-vacio">
            <p className="vitrina-vacio-texto">{error}</p>
          </div>
        ) : platosFiltrados.length > 0 ? (
          <div className="grilla-platos">
            {platosFiltrados.map((plato) => (
              <TarjetaPlato
                key={plato.idplato || plato.id}
                plato={plato}
                onPedirClick={onSeleccionarPlato}
              />
            ))}
          </div>
        ) : (
          <div className="vitrina-vacio">
            <span className="vitrina-vacio-icono" role="img" aria-label="Sin platos">🍽️</span>
            <p className="vitrina-vacio-texto">No hay platos disponibles en esta categoría por el momento.</p>
          </div>
        )}
      </div>
    </section>
  );
}
