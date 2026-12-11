// ========================================================
// REDUCER: GESTIÓN DE MESAS (REDUX - Patrón redux20251)
// Sincronizado con la tabla `mesa` en MySQL
// ========================================================

export const MESAS_LOADING = 'MESAS_LOADING';
export const SET_MESAS = 'SET_MESAS';
export const ADD_MESA = 'ADD_MESA';
export const UPDATE_MESA = 'UPDATE_MESA';
export const DELETE_MESA = 'DELETE_MESA';
export const SET_MESA_SELECCIONADA = 'SET_MESA_SELECCIONADA';
export const MESAS_ERROR = 'MESAS_ERROR';
export const SET_MESAS_MENSAJE = 'SET_MESAS_MENSAJE';
export const CLEAR_MESAS_ESTADO = 'CLEAR_MESAS_ESTADO';

const initialState = {
  lista: [],
  mesaSeleccionada: null,
  loading: false,
  error: null,
  mensaje: null
};

const mesasReducer = (state = initialState, action) => {
  switch (action.type) {
    case MESAS_LOADING:
      return {
        ...state,
        loading: action.payload,
        error: action.payload ? null : state.error
      };

    case SET_MESAS:
      return {
        ...state,
        lista: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
        error: null
      };

    case ADD_MESA:
      return {
        ...state,
        lista: [...state.lista, action.payload],
        loading: false,
        error: null
      };

    case UPDATE_MESA:
      return {
        ...state,
        lista: state.lista.map((mesa) =>
          mesa.idmesa === action.payload.idmesa
            ? { ...mesa, ...action.payload }
            : mesa
        ),
        mesaSeleccionada: null,
        loading: false,
        error: null
      };

    case DELETE_MESA:
      return {
        ...state,
        lista: state.lista.filter((mesa) => mesa.idmesa !== action.payload),
        loading: false,
        error: null
      };

    case SET_MESA_SELECCIONADA:
      return {
        ...state,
        mesaSeleccionada: action.payload
      };

    case MESAS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
        mensaje: null
      };

    case SET_MESAS_MENSAJE:
      return {
        ...state,
        mensaje: action.payload,
        error: null
      };

    case CLEAR_MESAS_ESTADO:
      return {
        ...state,
        error: null,
        mensaje: null
      };

    default:
      return state;
  }
};

export default mesasReducer;

