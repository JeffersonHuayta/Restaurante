import { legacy_createStore as createStore, combineReducers } from 'redux';
import platosReducer from '../Reducers/platosReducer';
import mesasReducer from '../Reducers/mesasReducer';
import reservasReducer from '../Reducers/reservasReducer';

/**
 * Store global de Redux (siguiendo el patrón de redux20251)
 * Centraliza los reducers de Platos, Mesas y Reservas conectados a MySQL/Laravel.
 */
const rootReducer = combineReducers({
  platos: platosReducer,
  mesas: mesasReducer,
  reservas: reservasReducer
});

const store = createStore(rootReducer);

export default store;
