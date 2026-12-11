import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './components/Inicio';
import ReservaModal from './components/ReservaModal/ReservaModal';
import AdminDashboard from './components/Admin/AdminDashboard';

/**
 * Componente principal de la aplicación.
 * Configura el enrutador con:
 * - `/` : Vista pública principal (Inicio)
 * - `/reservas` : Página dedicada del Protocolo de Reservas
 * - `/admin` : Panel de Administración (AdminDashboard)
 */
const App = () => {
  const [usuarioActual, setUsuarioActual] = useState(null);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Inicio
              usuarioActual={usuarioActual}
              setUsuarioActual={setUsuarioActual}
            />
          }
        />
        <Route
          path="/reservas"
          element={<ReservaModal usuarioActual={usuarioActual} />}
        />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
