// ========================================================
// REDUCER: GESTIÓN DE RESERVAS (REDUX)
// Sincronizado con la tabla `reserva` en MySQL
// ========================================================

export const RESERVAS_LOADING = 'RESERVAS_LOADING';
export const SET_RESERVAS = 'SET_RESERVAS';
export const ADD_RESERVA = 'ADD_RESERVA';
export const UPDATE_RESERVA = 'UPDATE_RESERVA';
export const DELETE_RESERVA = 'DELETE_RESERVA';
export const RESERVAS_ERROR = 'RESERVAS_ERROR';
export const SET_RESERVAS_MENSAJE = 'SET_RESERVAS_MENSAJE';
export const CLEAR_RESERVAS_ESTADO = 'CLEAR_RESERVAS_ESTADO';

const initialState = {
  lista: [],
  loading: false,
  error: null,
  mensaje: null
};

const reservasReducer = (state = initialState, action) => {
  switch (action.type) {
    case RESERVAS_LOADING:
      return {
        ...state,
        loading: action.payload,
        error: action.payload ? null : state.error
      };

    case SET_RESERVAS:
      return {
        ...state,
        lista: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
        error: null
      };

    case ADD_RESERVA:
      return {
        ...state,
        lista: [action.payload, ...state.lista],
        loading: false,
        error: null
      };

    case UPDATE_RESERVA:
      return {
        ...state,
        lista: state.lista.map((r) =>
          r.idreserva === action.payload.idreserva ? { ...r, ...action.payload } : r
        ),
        loading: false,
        error: null
      };

    case DELETE_RESERVA:
      return {
        ...state,
        lista: state.lista.filter((r) => r.idreserva !== action.payload),
        loading: false,
        error: null
      };

    case RESERVAS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
        mensaje: null
      };

    case SET_RESERVAS_MENSAJE:
      return {
        ...state,
        mensaje: action.payload,
        error: null
      };

    case CLEAR_RESERVAS_ESTADO:
      return {
        ...state,
        error: null,
        mensaje: null
      };

    default:
      return state;
  }
};

export default reservasReducer;

