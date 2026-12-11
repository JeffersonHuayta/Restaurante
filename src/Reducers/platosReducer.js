// ========================================================
// REDUCER: GESTIÓN DEL CATÁLOGO DE PLATOS (REDUX)
// Referencia: patrón Reducer clásico (redux20251)
// Campos del modelo Laravel `Plato`:
//   idplato, nombreplato, categoria, estadoplato
// ========================================================

export const PLATOS_LOADING = 'PLATOS_LOADING';
export const SET_PLATOS = 'SET_PLATOS';
export const ADD_PLATO = 'ADD_PLATO';
export const UPDATE_PLATO = 'UPDATE_PLATO';
export const DELETE_PLATO = 'DELETE_PLATO';
export const SET_PLATO_SELECCIONADO = 'SET_PLATO_SELECCIONADO';
export const PLATOS_ERROR = 'PLATOS_ERROR';
export const SET_PLATOS_MENSAJE = 'SET_PLATOS_MENSAJE';
export const CLEAR_PLATOS_ESTADO = 'CLEAR_PLATOS_ESTADO';

const initialState = {
  lista: [],
  platoSeleccionado: null,
  loading: false,
  error: null,
  mensaje: null
};

const platosReducer = (state = initialState, action) => {
  switch (action.type) {
    case PLATOS_LOADING:
      return {
        ...state,
        loading: action.payload,
        error: action.payload ? null : state.error
      };

    case SET_PLATOS:
      return {
        ...state,
        lista: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
        error: null
      };

    case ADD_PLATO:
      return {
        ...state,
        lista: [...state.lista, action.payload],
        loading: false,
        error: null
      };

    case UPDATE_PLATO:
      return {
        ...state,
        lista: state.lista.map((plato) =>
          plato.idplato === action.payload.idplato
            ? { ...plato, ...action.payload }
            : plato
        ),
        platoSeleccionado: null,
        loading: false,
        error: null
      };

    case DELETE_PLATO:
      return {
        ...state,
        lista: state.lista.filter((plato) => plato.idplato !== action.payload),
        loading: false,
        error: null
      };

    case SET_PLATO_SELECCIONADO:
      return {
        ...state,
        platoSeleccionado: action.payload
      };

    case PLATOS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
        mensaje: null
      };

    case SET_PLATOS_MENSAJE:
      return {
        ...state,
        mensaje: action.payload,
        error: null
      };

    case CLEAR_PLATOS_ESTADO:
      return {
        ...state,
        error: null,
        mensaje: null
      };

    default:
      return state;
  }
};

export default platosReducer;

