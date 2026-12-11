// ========================================================
// Mock Data: Catálogo de Platos y Categorías del Restaurante
// ========================================================

// Lista de categorías para las pestañas de navegación
export const CATEGORIAS = [
  { id: 'especialidades', label: 'Especialidades del Chef', icono: '⭐' },
  { id: 'entradas', label: 'Entradas', icono: '🥗' },
  { id: 'fondos', label: 'Platos de Fondo', icono: '🍖' },
  { id: 'postres', label: 'Postres', icono: '🍰' },
  { id: 'bebidas', label: 'Bebidas', icono: '🍸' },
];

// Listado de platos disponibles en el restaurante
export const PLATOS = [
  // --- ENTRADAS ---
  {
    id: 1,
    nombre: 'Ceviche Clásico de Corvina',
    categoria: 'entradas',
    descripcion: 'Dados frescos de corvina marinados en zumo de limón recién exprimido, ají limo, cebolla morada, choclo desgranado y camote glaseado.',
    precio: 48.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '15-20 min'
  },
  {
    id: 2,
    nombre: 'Causa Limeña con Pulpa de Cangrejo',
    categoria: 'entradas',
    descripcion: 'Suave masa de papa amarilla sazonada con ají amarillo y limón, rellena de abundante pulpa de cangrejo y palta fuerte.',
    precio: 36.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '15 min'
  },
  {
    id: 3,
    nombre: 'Tequeños Crujientes de Lomo',
    categoria: 'entradas',
    descripcion: 'Masa wantán rellena de trozos de lomo saltado flameado, servidos con guacamole cremoso de la casa.',
    precio: 32.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '12-15 min'
  },
  {
    id: 4,
    nombre: 'Carpaccio de Res Trufado',
    categoria: 'entradas',
    descripcion: 'Láminas finas de lomo de res con vinagreta de trufas negras, láminas de queso parmesano reggiano y alcaparras crocantes.',
    precio: 42.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '10 min'
  },

  // --- PLATOS DE FONDO ---
  {
    id: 5,
    nombre: 'Lomo Saltado con Risotto al Ají Amarillo',
    categoria: 'fondos',
    descripcion: 'Trozos tiernos de lomo fino salteados al wok con cebolla crujiente, tomates jugosos y reducción de soya, sobre cremoso risotto huancaína.',
    precio: 58.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '20-25 min'
  },
  {
    id: 6,
    nombre: 'Arroz con Mariscos al Fuego',
    categoria: 'fondos',
    descripcion: 'Arroz criollo meloso con mixtura de mariscos seleccionados (langostinos, calamares, conchas) flambeados con pisco quebranta.',
    precio: 54.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '25 min'
  },
  {
    id: 7,
    nombre: 'Seco de Asado de Tira con Tacu Tacu',
    categoria: 'fondos',
    descripcion: 'Costilla de res cocida a fuego lento durante 8 horas en salsa de cilantro norteño y chicha de jora, acompañada de tacu tacu crocante.',
    precio: 64.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '20 min'
  },
  {
    id: 8,
    nombre: 'Salmón Grillado en Reducción de Maracuyá',
    categoria: 'fondos',
    descripcion: 'Filete de salmón fresco sellado a la plancha, bañado en salsa agridulce de maracuyá y acompañado de puré de camote rústico.',
    precio: 56.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '20 min'
  },

  // --- POSTRES ---
  {
    id: 9,
    nombre: 'Suspiro a la Limeña Tradicional',
    categoria: 'postres',
    descripcion: 'Cremoso manjar blanco a base de yemas y leche evaporada, coronado con merengue al oporto y un toque de canela recién molida.',
    precio: 22.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '8 min'
  },
  {
    id: 10,
    nombre: 'Volcán de Chocolate Belga 70%',
    categoria: 'postres',
    descripcion: 'Bizcocho tibio de cacao fino de aroma con corazón fundido de chocolate caliente, servido con helado artesanal de vainilla de Papantla.',
    precio: 28.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '12 min'
  },
  {
    id: 11,
    nombre: 'Tarta de Queso con Frutos del Bosque',
    categoria: 'postres',
    descripcion: 'Cheesecake horneado al estilo vasco, cremoso por dentro con coulis artesanal de frambuesas y arándanos silvestres.',
    precio: 24.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '8 min'
  },

  // --- BEBIDAS ---
  {
    id: 12,
    nombre: 'Pisco Sour Catedral Tradicional',
    categoria: 'bebidas',
    descripcion: 'Nuestra receta emblemática: Pisco Quebranta premium, zumo fresco de limón, jarabe de goma, clara de huevo y gotas de amargo de angostura.',
    precio: 32.00,
    esEspecialidad: true,
    imagen: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '5-8 min'
  },
  {
    id: 13,
    nombre: 'Chilcano de Maracuyá y Muña',
    categoria: 'bebidas',
    descripcion: 'Pisco Acholado seleccionado, pulpa natural de maracuyá, infusión de muña andina, ginger ale y hielo cristalino.',
    precio: 26.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '5 min'
  },
  {
    id: 14,
    nombre: 'Chicha Morada Maíz Criollo (Jarra)',
    categoria: 'bebidas',
    descripcion: 'Bebida artesanal preparada con maíz morado, piña dorada, manzana, canela y clavo de olor. Refrescante y 100% natural.',
    precio: 18.00,
    esEspecialidad: false,
    imagen: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80',
    tiempoPreparacion: '3 min'
  }
];

// ========================================================
// PERSISTENCIA Y GESTIÓN EN TIEMPO REAL DEL MENÚ (PLATOS)
// ========================================================
const STORAGE_KEY_PLATOS = 'paisajista_platos_v1';

/**
 * Obtener todos los platos del sistema desde LocalStorage o catálogo inicial
 */
export const obtenerPlatosSistema = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PLATOS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error al leer platos:', e);
  }
  return PLATOS;
};

/**
 * Guardar lista completa de platos en LocalStorage y notificar al sistema
 */
export const guardarPlatosSistema = (listaPlatos) => {
  try {
    localStorage.setItem(STORAGE_KEY_PLATOS, JSON.stringify(listaPlatos));
    window.dispatchEvent(new Event('sistema_actualizado'));
    return listaPlatos;
  } catch (e) {
    console.error('Error al guardar platos:', e);
    return listaPlatos;
  }
};

/**
 * Agregar un nuevo plato desde el Panel de Administrador
 */
export const agregarPlatoSistema = (nuevoPlato) => {
  const actuales = obtenerPlatosSistema();
  const platoConId = {
    ...nuevoPlato,
    id: nuevoPlato.id || Date.now(),
    precio: parseFloat(nuevoPlato.precio) || 0
  };
  const actualizados = [platoConId, ...actuales];
  guardarPlatosSistema(actualizados);
  return actualizados;
};

/**
 * Eliminar un plato por ID
 */
export const eliminarPlatoSistema = (id) => {
  const actuales = obtenerPlatosSistema();
  const actualizados = actuales.filter((p) => p.id !== id);
  guardarPlatosSistema(actualizados);
  return actualizados;
};

