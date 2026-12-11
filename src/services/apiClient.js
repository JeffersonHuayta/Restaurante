// ========================================================
// CLIENTE HTTP BASE PARA EL BACKEND LARAVEL (idatrestaurant2025)
// Conecta con XAMPP Apache o `php artisan serve` automáticamente
// e incluye traducción al español de mensajes de validación.
// ========================================================

const URL_XAMPP = 'http://localhost/idatrestaurant2025/public/api';
const URL_ARTISAN = 'http://127.0.0.1:8000/api';

const URL_INICIAL = (process.env.REACT_APP_API_URL || URL_XAMPP).replace(/\/$/, '');
let urlActiva = URL_INICIAL;

export const obtenerUrlBaseApi = () => urlActiva;

const NOMBRES_CAMPOS_ES = {
  codigoinventario: 'código de inventario',
  nombremessa: 'nombre de la mesa',
  numeromesa: 'número de mesa',
  nombreplato: 'nombre del plato',
  categoria: 'categoría',
  descripcion: 'descripción',
  descripcionmesa: 'descripción de la mesa',
  precio: 'precio',
  precioadelanto: 'precio de adelanto',
  cantidadsillas: 'capacidad de personas',
  dni: 'DNI',
  correo: 'correo electrónico',
  email: 'correo electrónico',
  telefono: 'teléfono',
  nombres: 'nombre',
  nombre: 'nombre',
  fechareserva: 'fecha de reserva',
  horainicio: 'hora de reserva'
};

/**
 * Traduce mensajes de validación estándar en inglés de Laravel a español claro.
 */
export const traducirMensajeValidacion = (msg) => {
  if (!msg || typeof msg !== 'string') return msg;

  let texto = msg;

  // "The <field> has already been taken."
  texto = texto.replace(
    /The\s+([a-zA-Z0-9_ ]+?)\s+has already been taken\.?/gi,
    (_, campoRaw) => {
      const clave = campoRaw.trim().toLowerCase().replace(/\s+/g, '');
      const nombreCampo = NOMBRES_CAMPOS_ES[clave] || campoRaw.trim();
      return `El ${nombreCampo} ya está registrado. Por favor elige otro diferente.`;
    }
  );

  // "The <field> field is required."
  texto = texto.replace(
    /The\s+([a-zA-Z0-9_ ]+?)\s+field is required\.?/gi,
    (_, campoRaw) => {
      const clave = campoRaw.trim().toLowerCase().replace(/\s+/g, '');
      const nombreCampo = NOMBRES_CAMPOS_ES[clave] || campoRaw.trim();
      return `El campo ${nombreCampo} es obligatorio.`;
    }
  );

  // "The <field> field must be a number / integer."
  texto = texto.replace(
    /The\s+([a-zA-Z0-9_ ]+?)\s+(?:field\s+)?must be an? (?:number|integer)\.?/gi,
    (_, campoRaw) => {
      const clave = campoRaw.trim().toLowerCase().replace(/\s+/g, '');
      const nombreCampo = NOMBRES_CAMPOS_ES[clave] || campoRaw.trim();
      return `El campo ${nombreCampo} debe ser un valor numérico válido.`;
    }
  );

  // "The <field> field must not be greater than X characters."
  texto = texto.replace(
    /The\s+([a-zA-Z0-9_ ]+?)\s+(?:field\s+)?(?:must not|may not) be greater than (\d+) characters\.?/gi,
    (_, campoRaw, max) => {
      const clave = campoRaw.trim().toLowerCase().replace(/\s+/g, '');
      const nombreCampo = NOMBRES_CAMPOS_ES[clave] || campoRaw.trim();
      return `El campo ${nombreCampo} no debe superar los ${max} caracteres.`;
    }
  );

  return texto;
};

const extraerMensajeError = (data, status) => {
  if (data && data.errors) {
    const detalles = Object.values(data.errors)
      .flat()
      .map(traducirMensajeValidacion)
      .join(' ');
    if (detalles) return detalles;
  }
  if (data && data.error_detail) {
    return `${traducirMensajeValidacion(data.message) || 'Error'}: ${traducirMensajeValidacion(data.error_detail)}`;
  }
  if (data && data.message) {
    return traducirMensajeValidacion(data.message);
  }
  return `Error en el servidor (HTTP ${status})`;
};

export const peticionApi = async (ruta, opciones = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(opciones.headers || {})
  };

  const ejecutar = async (baseUrl) => {
    const respuesta = await fetch(`${baseUrl}${ruta}`, {
      ...opciones,
      headers
    });

    const texto = await respuesta.text();
    let data = null;
    try {
      data = texto ? JSON.parse(texto) : null;
    } catch {
      data = { message: texto };
    }

    if (!respuesta.ok) {
      throw new Error(extraerMensajeError(data, respuesta.status));
    }

    return data;
  };

  try {
    return await ejecutar(urlActiva);
  } catch (error) {
    const esErrorRed =
      error instanceof TypeError || /Failed to fetch|NetworkError/i.test(error.message);
    const urlAlternativa = urlActiva === URL_XAMPP ? URL_ARTISAN : URL_XAMPP;

    if (esErrorRed && urlAlternativa !== urlActiva) {
      try {
        const resultado = await ejecutar(urlAlternativa);
        urlActiva = urlAlternativa;
        return resultado;
      } catch {
        throw new Error(
          `No se pudo conectar con el servidor Laravel (${URL_XAMPP} ni ${URL_ARTISAN}). Verifica que Apache y MySQL estén activos en XAMPP.`
        );
      }
    }

    throw error;
  }
};
