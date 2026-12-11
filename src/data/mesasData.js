// ========================================================
// DATA: MESAS, ZONAS, RESERVAS Y RESEÑAS (PAISAJISTA)
// Sincronizado con LocalStorage para el Panel de Administración
// ========================================================

import logoPasajista from '../assets/logo-pasajista.png';

export const LOGO_RESTAURANTE = logoPasajista;
export const NOMBRE_RESTAURANTE = 'PasaJista';

/**
 * Obtiene la fecha local en formato YYYY-MM-DD (evitando desfases por zona horaria UTC).
 */
export const obtenerFechaLocalISO = (offsetDias = 0) => {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + offsetDias);
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
};

// Zonas disponibles del restaurante
export const ZONAS_RESTAURANTE = [
  { id: 'todas', label: 'Todas las Zonas' },
  { id: 'salon', label: 'Salón Principal' },
  { id: 'terraza', label: 'Terraza' },
  { id: 'ventana', label: 'Ventana' },
  { id: 'vip', label: 'VIP' },
  { id: 'jardin', label: 'Jardín de Invierno' },
];

// Catálogo inicial de mesas del restaurante (todas inician disponibles / vacías)
export const MESAS_INICIALES = [
  {
    id: 'M-01',
    numero: 1,
    nombre: 'Mesa Roble 1',
    zona: 'salon',
    zonaNombre: 'Salón Principal',
    capacidad: 2,
    precioAdelanto: 30.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Ubicación central con iluminación tenue y sillones acolchados.',
    caracteristicas: ['Íntima', 'Cerca a la cava', 'Música ambiental suave']
  },
  {
    id: 'M-02',
    numero: 2,
    nombre: 'Mesa Roble 2',
    zona: 'salon',
    zonaNombre: 'Salón Principal',
    capacidad: 4,
    precioAdelanto: 45.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Mesa cuadrada espaciosa para familias o grupos de amigos.',
    caracteristicas: ['Vista a la cocina abierta', 'Sillas ergonómicas']
  },
  {
    id: 'M-03',
    numero: 3,
    nombre: 'Mesa Imperial',
    zona: 'salon',
    zonaNombre: 'Salón Principal',
    capacidad: 8,
    precioAdelanto: 75.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Mesa ejecutiva para reuniones corporativas o familias numerosas.',
    caracteristicas: ['Capacidad ampliada', 'Servicio preferencial']
  },
  {
    id: 'M-04',
    numero: 4,
    nombre: 'Terraza Sol Poniente',
    zona: 'terraza',
    zonaNombre: 'Terraza Panorámica',
    capacidad: 2,
    precioAdelanto: 40.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Romántica mesa en el balcón con vistas espectaculares al atardecer.',
    caracteristicas: ['Vista panorámica', 'Calefactor exterior', 'Velas aromáticas']
  },
  {
    id: 'M-05',
    numero: 5,
    nombre: 'Terraza Lounge',
    zona: 'terraza',
    zonaNombre: 'Terraza Panorámica',
    capacidad: 4,
    precioAdelanto: 55.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Espacio al aire libre con sillones modulares y ambiente lounge.',
    caracteristicas: ['Cócteles de autor', 'Ambiente al aire libre']
  },
  {
    id: 'M-06',
    numero: 6,
    nombre: 'Terraza Bahía',
    zona: 'terraza',
    zonaNombre: 'Terraza Panorámica',
    capacidad: 6,
    precioAdelanto: 65.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Mesa amplia al aire libre con vista abierta y sombra retráctil.',
    caracteristicas: ['Vista 180°', 'Zona para celebraciones']
  },
  {
    id: 'M-07',
    numero: 7,
    nombre: 'Cava Privada Don Manuel',
    zona: 'vip',
    zonaNombre: 'Zona VIP & Cava',
    capacidad: 6,
    precioAdelanto: 80.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Salón reservado dentro de la cava subterránea con sumiller dedicado.',
    caracteristicas: ['Privacidad total', 'Sommelier exclusivo', 'Maridaje guiado']
  },
  {
    id: 'M-08',
    numero: 8,
    nombre: 'Palco Presidencial',
    zona: 'vip',
    zonaNombre: 'Zona VIP & Cava',
    capacidad: 10,
    precioAdelanto: 100.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=600&q=80',
    descripcion: 'La mesa más exclusiva del restaurante, vajilla de plata y cristalería fina.',
    caracteristicas: ['Acceso VIP', 'Atención de Chef', 'Entrada privada']
  },
  {
    id: 'M-09',
    numero: 9,
    nombre: 'Jardín Olivo',
    zona: 'jardin',
    zonaNombre: 'Jardín de Invierno',
    capacidad: 2,
    precioAdelanto: 35.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Rodeada de plantas naturales y orquídeas bajo techo de cristal.',
    caracteristicas: ['Jardín botánico', 'Tranquilidad absoluta']
  },
  {
    id: 'M-10',
    numero: 10,
    nombre: 'Jardín Fuente de Agua',
    zona: 'jardin',
    zonaNombre: 'Jardín de Invierno',
    capacidad: 4,
    precioAdelanto: 50.00,
    estado: 'disponible',
    imagen: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=600&q=80',
    descripcion: 'Mesa junto al susurro relajante de la fuente de piedra natural.',
    caracteristicas: ['Sonido de agua', 'Climatizada']
  }
];

// Base de datos simulada de clientes frecuentes para autocompletado por DNI (Perú)
export const CLIENTES_FRECUENTES_DNI = {
  '71234567': {
    dni: '71234567',
    nombres: 'Carlos Eduardo',
    apellidos: 'Mendoza Ríos',
    nombreCompleto: 'Carlos Eduardo Mendoza Ríos',
    telefono: '987654321',
    email: 'carlos.mendoza@gmail.com',
    esClienteFrecuente: true,
    notas: 'Preferencia por mesas cerca a ventanas y agua sin gas.'
  },
  '45678901': {
    dni: '45678901',
    nombres: 'María Fernanda',
    apellidos: 'Salazar Ponce',
    nombreCompleto: 'María Fernanda Salazar Ponce',
    telefono: '912345678',
    email: 'maria.salazar@outlook.com',
    esClienteFrecuente: true,
    notas: 'Alergia alimentaria leve a frutos secos.'
  },
  '09876543': {
    dni: '09876543',
    nombres: 'Jorge Luis',
    apellidos: 'Alvares Quispe',
    nombreCompleto: 'Jorge Luis Alvares Quispe',
    telefono: '998877665',
    email: 'jorge.alvares@empresa.pe',
    esClienteFrecuente: true,
    notas: 'Cliente corporativo VIP.'
  },
  '87654321': {
    dni: '87654321',
    nombres: 'Valeria Lucía',
    apellidos: 'Contreras Vega',
    nombreCompleto: 'Valeria Lucía Contreras Vega',
    telefono: '976543210',
    email: 'valeria.contreras@gmail.com',
    esClienteFrecuente: true,
    notas: 'Celebración recurrente de aniversarios.'
  }
};

// Horas disponibles para reservas en horario continuo (sin turnos)
export const HORAS_DISPONIBLES = [
  '12:00', '13:00', '14:00', '15:00', '16:00',
  '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'
];

// ========================================================
// GESTIÓN DE MESAS Y RESERVAS EN TIEMPO REAL (VACÍO INICIALMENTE)
// ========================================================
const STORAGE_KEY_RESERVAS = 'paisajista_reservas_v1';
const STORAGE_KEY_MESAS = 'paisajista_mesas_v1';
const STORAGE_KEY_RESENAS = 'paisajista_resenas_v1';

// Las reservas inician vacías para que se puedan registrar desde cero y ver en el Admin
export const RESERVAS_INICIALES = [];

/**
 * Obtener catálogo de mesas desde LocalStorage o iniciar todas disponibles
 */
export const obtenerMesasSistema = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_MESAS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error al leer mesas:', e);
  }
  return MESAS_INICIALES;
};

/**
 * Guardar estado de las mesas desde el Admin
 */
export const guardarMesasSistema = (listaMesas) => {
  try {
    localStorage.setItem(STORAGE_KEY_MESAS, JSON.stringify(listaMesas));
    window.dispatchEvent(new Event('sistema_actualizado'));
  } catch (e) {
    console.error('Error al guardar mesas:', e);
  }
};

/**
 * Agregar una nueva mesa desde el Panel de Administrador
 */
export const agregarMesaSistema = (nuevaMesa) => {
  const actuales = obtenerMesasSistema();
  const idGenerado = nuevaMesa.id || `M-${String(actuales.length + 1).padStart(2, '0')}`;
  const mesaCompleta = {
    ...nuevaMesa,
    id: idGenerado,
    numero: parseInt(nuevaMesa.numero) || (actuales.length + 1),
    capacidad: parseInt(nuevaMesa.capacidad) || 2,
    precioAdelanto: parseFloat(nuevaMesa.precioAdelanto) || 30.00,
    estado: nuevaMesa.estado || 'disponible',
    caracteristicas: nuevaMesa.caracteristicas || ['Climatizada', 'Servicio preferencial']
  };
  const actualizadas = [mesaCompleta, ...actuales];
  guardarMesasSistema(actualizadas);
  return actualizadas;
};

/**
 * Eliminar una mesa por ID
 */
export const eliminarMesaSistema = (id) => {
  const actuales = obtenerMesasSistema();
  const actualizadas = actuales.filter((m) => m.id !== id);
  guardarMesasSistema(actualizadas);
  return actualizadas;
};

/**
 * Obtener reservas desde LocalStorage (inicia vacío [])
 */
export const obtenerReservas = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_RESERVAS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error al leer reservas:', e);
  }
  return RESERVAS_INICIALES;
};

/**
 * Guardar lista completa de reservas en LocalStorage
 */
export const actualizarListaReservas = (listaReservas) => {
  try {
    localStorage.setItem(STORAGE_KEY_RESERVAS, JSON.stringify(listaReservas));
    window.dispatchEvent(new Event('sistema_actualizado'));
  } catch (e) {
    console.error('Error al actualizar reservas:', e);
  }
};

/**
 * Guardar una nueva reserva en LocalStorage y notificar al Panel de Administración
 */
export const guardarReservaEnSistema = (nuevaReserva) => {
  try {
    const actuales = obtenerReservas();
    const actualizadas = [nuevaReserva, ...actuales];
    localStorage.setItem(STORAGE_KEY_RESERVAS, JSON.stringify(actualizadas));
    window.dispatchEvent(new Event('sistema_actualizado'));
    return actualizadas;
  } catch (e) {
    console.error('Error al guardar reserva:', e);
    return [nuevaReserva];
  }
};

/**
 * Filtra y devuelve las mesas según la fecha y hora seleccionadas.
 * Todas las mesas inician disponibles salvo que ya tengan una reserva activa en esa fecha y hora
 * o hayan sido bloqueadas manualmente en el Panel de Administración.
 */
export const obtenerMesasPorFechaHora = (mesasCatalogo, fecha, hora) => {
  if (!fecha || !hora) return [];

  const mesasActuales = obtenerMesasSistema();
  const reservasExistentes = obtenerReservas();

  return mesasActuales.map((mesa) => {
    // Si el administrador marcó manualmente la mesa como ocupada o en proceso
    if (mesa.estado !== 'disponible') {
      return mesa;
    }

    // Verificar si existe una reserva confirmada o en proceso para esta misma mesa, fecha y hora
    const reservadaEnHorario = reservasExistentes.some(
      (r) =>
        r.estado !== 'Cancelada' &&
        r.fecha === fecha &&
        r.hora === hora &&
        (r.mesaId === mesa.id || r.mesa === mesa.nombre)
    );

    return {
      ...mesa,
      estado: reservadaEnHorario ? 'ocupada' : 'disponible'
    };
  });
};

// ========================================================
// GESTIÓN DE RESEÑAS DE CLIENTES
// ========================================================
export const RESENAS_INICIALES = [
  {
    id: 1,
    nombre: 'Lucía Fernández',
    calificacion: 5,
    fecha: '2026-11-01',
    comentario: 'Una experiencia gastronómica inigualable. Los cortes a la brasa y la atención en la terraza superaron todas nuestras expectativas.'
  },
  {
    id: 2,
    nombre: 'Rodrigo Vargas',
    calificacion: 5,
    fecha: '2026-11-03',
    comentario: 'El ambiente es sumamente elegante y acogedor. El sistema de reserva fue muy rápido y nuestra mesa estaba lista al llegar.'
  }
];

export const obtenerResenas = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_RESENAS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error al leer reseñas:', e);
  }
  return RESENAS_INICIALES;
};

export const agregarResenaSistema = (nuevaResena) => {
  try {
    const actuales = obtenerResenas();
    const actualizadas = [nuevaResena, ...actuales];
    localStorage.setItem(STORAGE_KEY_RESENAS, JSON.stringify(actualizadas));
    window.dispatchEvent(new Event('sistema_actualizado'));
    return actualizadas;
  } catch (e) {
    console.error('Error al guardar reseña:', e);
    return [nuevaResena];
  }
};

/**
 * Función auxiliar para formatear montos en Soles Peruanos (S/.)
 */
export const formatearSoles = (monto) => {
  return `S/. ${Number(monto).toFixed(2)}`;
};

/**
 * Función para generar enlace directo a Google Calendar
 */
export const generarEnlaceGoogleCalendar = ({
  codigo,
  fecha,
  hora,
  comensales,
  mesaNombre,
  zonaNombre,
  nombre,
  notasAdicionales
}) => {
  const fechaLimpia = (fecha || '').replace(/-/g, '');
  const [horas = '13', minutos = '00'] = (hora || '13:00').split(':');
  const horaFin = String(Number(horas) + 2).padStart(2, '0');

  const fechaInicioStr = `${fechaLimpia}T${horas}${minutos}00`;
  const fechaFinStr = `${fechaLimpia}T${horaFin}${minutos}00`;

  const titulo = encodeURIComponent(`Reserva en ${NOMBRE_RESTAURANTE}: ${mesaNombre} (${codigo})`);
  const detalles = encodeURIComponent(
    `Código de Reserva: ${codigo}\n` +
    `Titular: ${nombre || 'Cliente'}\n` +
    `Mesa: ${mesaNombre} (${zonaNombre})\n` +
    `Comensales: ${comensales} personas\n` +
    `Hora: ${hora}\n` +
    (notasAdicionales ? `Notas adicionales: ${notasAdicionales}\n` : '') +
    `Ubicación: Av. El Golf 450, San Isidro, Lima, Perú\n` +
    `Por favor presentarse con 10 minutos de anticipación.`
  );
  const ubicacion = encodeURIComponent('Av. El Golf 450, San Isidro, Lima, Perú');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${titulo}&dates=${fechaInicioStr}/${fechaFinStr}&details=${detalles}&location=${ubicacion}`;
};

/**
 * Función para generar enlace directo a WhatsApp para compartir el voucher
 */
export const generarEnlaceWhatsApp = ({
  codigo,
  fecha,
  hora,
  mesaNombre,
  nombre,
  comensales,
  notasAdicionales
}) => {
  const mensaje = encodeURIComponent(
    `¡Hola ${nombre}! Confirmación de tu reserva en *${NOMBRE_RESTAURANTE}*\n\n` +
    `Código: ${codigo}\n` +
    `Fecha: ${fecha}\n` +
    `Hora: ${hora} hrs\n` +
    `Mesa: ${mesaNombre}\n` +
    `Comensales: ${comensales} personas\n` +
    (notasAdicionales ? `Notas adicionales: ${notasAdicionales}\n` : '') +
    `Dirección: Av. El Golf 450, San Isidro, Lima\n\n` +
    `¡Te esperamos para vivir una experiencia gastronómica única!`
  );
  return `https://wa.me/?text=${mensaje}`;
};
