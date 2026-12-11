// ========================================================
// DATA: PERFIL DEL CLIENTE, HISTORIAL Y PREFERENCIAS (MI CUENTA)
// Sincronizado con LocalStorage para persistencia en Pasajista
// ========================================================

const STORAGE_KEY_CLIENTE = 'paisajista_cliente_perfil_v1';
const STORAGE_KEY_RESERVAS_CLIENTE = 'paisajista_cliente_reservas_v1';

// Perfil de prueba inicial enriquecido
export const CLIENTE_DEFAULT = {
  dni: '71234567',
  nombre: 'Carlos Eduardo Mendoza Ríos',
  telefono: '987 654 321',
  email: 'carlos.mendoza@pasajista.pe',
  alergias: ['Gluten', 'Lactosa'],
  zonaFavorita: 'salon', // 'salon' | 'terraza' | 'vip' | 'jardin'
  preferenciasNotas: 'Preferencia por mesas amplias cerca a ventanas y servicio de agua mineral.',
  fechaMiembro: '15 de marzo de 2024',
  nivelClub: 'Miembro Gourmet Gold',
  visitasCompletadas: 6
};

// Zonas disponibles para preferencias
export const OPCIONES_ZONAS_FAVORITAS = [
  { id: 'salon', nombre: 'Salón Principal', desc: 'Ambiente cálido, íntimo y elegante' },
  { id: 'terraza', nombre: 'Terraza Panorámica', desc: 'Vistas abiertas, brisa y aire libre' },
  { id: 'vip', nombre: 'Zona VIP & Cava', desc: 'Exclusividad y selección de vinos de autor' },
  { id: 'jardin', nombre: 'Jardín de Invierno', desc: 'Rodeado de naturaleza y fuente de agua' }
];

// Opciones de restricciones y alergias alimentarias
export const OPCIONES_RESTRICCIONES = [
  { id: 'Gluten', label: 'Gluten / Celíaco' },
  { id: 'Lactosa', label: 'Lactosa / Sin lácteos' },
  { id: 'Mariscos', label: 'Mariscos y Crustáceos' },
  { id: 'Frutos Secos', label: 'Frutos Secos / Maní' },
  { id: 'Soja', label: 'Soja' },
  { id: 'Vegetariano', label: 'Vegetariano' },
  { id: 'Vegano', label: 'Vegano' }
];

// Reservas de prueba iniciales del cliente
export const RESERVAS_CLIENTE_MOCK = {
  proximas: [
    {
      codigo: '#RES-4821',
      fecha: '2026-11-20',
      hora: '20:30',
      mesaId: 'M-02',
      mesaNombre: 'Mesa Roble 2',
      zonaNombre: 'Salón Principal',
      comensales: 4,
      estado: 'Confirmada', // 🟢 Confirmada
      montoAdelanto: 45.00,
      metodoPago: 'Yape Oficial (Op. 892134)',
      notas: 'Celebración de cumpleaños familiar.',
      fechaCreacion: '2026-11-04'
    },
    {
      codigo: '#RES-5104',
      fecha: '2026-11-28',
      hora: '14:00',
      mesaId: 'M-04',
      mesaNombre: 'Terraza Sol Poniente',
      zonaNombre: 'Terraza Panorámica',
      comensales: 2,
      estado: 'Confirmada',
      montoAdelanto: 40.00,
      metodoPago: 'Tarjeta Visa Gold (**** 4129)',
      notas: 'Almuerzo de aniversario.',
      fechaCreacion: '2026-11-05'
    }
  ],
  historial: [
    {
      codigo: '#RES-3920',
      fecha: '2026-10-18',
      hora: '21:00',
      mesaNombre: 'Mesa Imperial',
      zonaNombre: 'Salón Principal',
      comensales: 8,
      estado: 'Completada',
      totalConsumo: 420.00,
      comentario: 'Cena de negocios impecable. El lomo fino a la brasa estuvo en su punto.',
      calificacion: 5
    },
    {
      codigo: '#RES-3150',
      fecha: '2026-09-02',
      hora: '13:30',
      mesaNombre: 'Terraza Lounge',
      zonaNombre: 'Terraza Panorámica',
      comensales: 4,
      estado: 'Completada',
      totalConsumo: 295.00,
      comentario: 'Excelente ambiente al aire libre y cócteles de autor extraordinarios.',
      calificacion: 5
    },
    {
      codigo: '#RES-2401',
      fecha: '2026-07-14',
      hora: '20:00',
      mesaNombre: 'Cava Reserva VIP',
      zonaNombre: 'Zona VIP & Cava',
      comensales: 2,
      estado: 'Completada',
      totalConsumo: 380.00,
      comentario: 'Maridaje y cata privada de vinos excepcional.',
      calificacion: 5
    },
    {
      codigo: '#RES-1890',
      fecha: '2026-05-30',
      hora: '19:30',
      mesaNombre: 'Jardín Fuente de Agua',
      zonaNombre: 'Jardín de Invierno',
      comensales: 4,
      estado: 'Completada',
      totalConsumo: 260.00,
      comentario: 'El sonido de la fuente y la atención fueron maravillosos.',
      calificacion: 4
    }
  ]
};

/**
 * Obtener perfil de usuario desde LocalStorage o usar el predeterminado
 */
export const obtenerPerfilCliente = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_CLIENTE);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error al leer perfil cliente:', e);
  }
  return CLIENTE_DEFAULT;
};

/**
 * Guardar perfil de usuario actualizado en LocalStorage
 */
export const guardarPerfilCliente = (nuevoPerfil) => {
  try {
    localStorage.setItem(STORAGE_KEY_CLIENTE, JSON.stringify(nuevoPerfil));
    window.dispatchEvent(new Event('cliente_actualizado'));
  } catch (e) {
    console.error('Error al guardar perfil cliente:', e);
  }
};

/**
 * Obtener reservas del cliente (próximas e historial)
 * Combina reservas mock y reservas hechas por el usuario en tiempo real
 */
export const obtenerReservasCliente = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_RESERVAS_CLIENTE);
    let guardadas = null;
    if (data) {
      guardadas = JSON.parse(data);
    } else {
      guardadas = RESERVAS_CLIENTE_MOCK;
    }

    // Traer también reservas hechas desde la app si coinciden con el usuario
    const reservasGenerales = JSON.parse(localStorage.getItem('paisajista_reservas_v1') || '[]');
    const reservasClienteGenerales = reservasGenerales
      .filter((rg) => !guardadas.proximas.some((p) => p.codigo === rg.codigo))
      .map((rg) => ({
        codigo: rg.codigo,
        fecha: rg.fecha,
        hora: rg.hora,
        mesaId: rg.mesa ? rg.mesa.id : 'M-GEN',
        mesaNombre: rg.mesa ? rg.mesa.nombre : 'Mesa Reservada',
        zonaNombre: rg.mesa ? rg.mesa.zonaNombre : 'Zona Principal',
        comensales: rg.comensales,
        estado: rg.estado || 'Confirmada',
        montoAdelanto: rg.pago ? rg.pago.montoAdelanto : 30.00,
        metodoPago: rg.pago ? `${rg.pago.metodo.toUpperCase()} (Op. ${rg.pago.codigoOperacion || 'OK'})` : 'Yape Oficial',
        notas: rg.notasAdicionales || 'Sin notas adicionales',
        fechaCreacion: rg.fechaRegistro ? rg.fechaRegistro.split('T')[0] : 'Hoy'
      }));

    return {
      proximas: [...reservasClienteGenerales, ...guardadas.proximas],
      historial: guardadas.historial
    };
  } catch (e) {
    console.error('Error al obtener reservas del cliente:', e);
    return RESERVAS_CLIENTE_MOCK;
  }
};

/**
 * Cancelar una reserva activa
 */
export const cancelarReservaCliente = (codigoReserva) => {
  try {
    // 1. Actualizar en reservas del cliente
    const actuales = obtenerReservasCliente();
    const proximasFiltradas = actuales.proximas.filter((r) => r.codigo !== codigoReserva);
    const cancelada = actuales.proximas.find((r) => r.codigo === codigoReserva);

    let historialActualizado = actuales.historial;
    if (cancelada) {
      historialActualizado = [
        {
          ...cancelada,
          estado: 'Cancelada',
          comentario: 'Reserva cancelada por el cliente.'
        },
        ...actuales.historial
      ];
    }

    const nuevoEstado = {
      proximas: proximasFiltradas,
      historial: historialActualizado
    };

    localStorage.setItem(STORAGE_KEY_RESERVAS_CLIENTE, JSON.stringify(nuevoEstado));

    // 2. Liberar la mesa en el sistema general de reservas
    const reservasGenerales = JSON.parse(localStorage.getItem('paisajista_reservas_v1') || '[]');
    const generalesActualizadas = reservasGenerales.map((r) =>
      r.codigo === codigoReserva ? { ...r, estado: 'Cancelada' } : r
    );
    localStorage.setItem('paisajista_reservas_v1', JSON.stringify(generalesActualizadas));

    window.dispatchEvent(new Event('sistema_actualizado'));
    window.dispatchEvent(new Event('cliente_actualizado'));

    return nuevoEstado;
  } catch (e) {
    console.error('Error al cancelar reserva:', e);
    return null;
  }
};

