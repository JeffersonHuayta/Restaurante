# PasaJista — Sistema Web de Reservas y Gestión Gastronómica

Aplicación web Full-Stack desarrollada con **React + Redux** (Frontend) y **Laravel 12 + MySQL** (Backend API REST) para la gestión integral de reservas de mesas en tiempo real, catálogo gastronómico y administración operativa del restaurante **PasaJista**.

---

## Estructura del Repositorio

- **`/` (Raíz — Frontend React `proyectoweb2025`)**:
  - `src/components/`: Componentes modulares en React y CSS responsivo (`Navbar`, `Hero`, `VitrinaGastronomica`, `ReservaModal`, `MiCuenta`, `AuthModal`, `AdminDashboard`, `CalendarioMesasOcupadas`, `Footer`).
  - `src/Store/` y `src/Reducers/`: Gestión de estado global con Redux (`platosReducer`, `mesasReducer`, `reservasReducer`).
  - `src/services/`: Cliente HTTP (`apiClient.js`, `platosApi.js`, `mesasApi.js`, `reservasApi.js`) con traducción de validaciones al español y reconexión automática entre Apache XAMPP y `php artisan serve`.
- **`/idatrestaurant2025` (Backend API REST Laravel 12)**:
  - `app/Http/Controllers/`: Controladores REST (`PlatoController`, `MesaController`, `ReservaController`, `ClienteController`).
  - `app/Models/`: Modelos Eloquent conectados a MySQL (`Plato`, `Mesa`, `Reserva`, `Cliente`).
  - `routes/api.php`: Endpoints REST para CRUD de platos, mesas, reservas y control de bloqueo temporal en vivo (`/mesas/{id}/bloquear`, `/mesas/{id}/latido`, `/mesas/{id}/liberar`).
  - `ScripDataMysql/idatrestaurant.sql`: Script completo de creación y poblado inicial de la base de datos MySQL (`idatrestaurant`).

---

## Características Principales

1. **Vitrina Gastronómica Dinámica**: Filtrado por categorías (*Especialidades del Chef*, *Entradas*, *Platos de Fondo*, *Postres* y *Bebidas*) sincronizado directamente con MySQL.
2. **Protocolo Interactivo de Reserva en Pocos Clics**:
   - Selección rápida en 1 clic de fecha (*Hoy*, *Mañana* o *Calendario Mensual*), número de personas, horario y zona del restaurante.
   - **Cuenta regresiva (10:00 min) y Bloqueo Temporal en tiempo real**: Al elegir una mesa, figura como *Bloqueo Temporal* para otros usuarios y en el panel administrador mientras se confirma la reserva, liberándose automáticamente si el cliente cancela, cambia de mesa o cierra la pestaña.
   - Confirmación con métodos de pago (*Yape*, *Plin* y *Tarjeta*) y emisión de **Voucher Digital con Código QR** (`#RES-XXXX`).
3. **Módulo "Mi Cuenta"**: Consulta de próximas reservas, descarga de ticket QR, historial de visitas, actualización de datos y preferencias gastronómicas.
4. **Panel de Administración (`/admin`)**:
   - Indicadores superiores en vivo: **Reservas Pendientes para Hoy**, **Garantías / Ingresos Recaudados** y **Reservas para Mañana**.
   - Calendario mensual interactivo de ocupación de mesas por día.
   - Gestión CRUD completa en MySQL para **Reservas**, **Mesas** y **Catálogo de Platos**, más moderación de **Reseñas**.

---

## Instalación y Ejecución Local

### 1. Base de Datos MySQL (XAMPP)
1. Inicia **Apache** y **MySQL** en el panel de control de XAMPP.
2. Abre `phpMyAdmin` (`http://localhost/phpmyadmin`) e importa el archivo:
   ```
   idatrestaurant2025/ScripDataMysql/idatrestaurant.sql
   ```

### 2. Backend Laravel (`idatrestaurant2025`)
1. Copia la carpeta `idatrestaurant2025` dentro de `htdocs` de XAMPP (o entra a ella desde la terminal).
2. Copia `.env.example` a `.env`, instala dependencias y genera la clave de aplicación:
   ```bash
   cd idatrestaurant2025
   cp .env.example .env
   composer install
   php artisan key:generate
   ```
   *(Asegúrate de que en `.env` figure `DB_DATABASE=idatrestaurant`)*.
3. Si no usas Apache en XAMPP, también puedes levantarlo con:
   ```bash
   php artisan serve
   ```

### 3. Frontend React
1. En la raíz del repositorio, instala las dependencias e inicia el servidor de desarrollo:
   ```bash
   cp .env.example .env
   npm install
   npm start
   ```
2. Abre `http://localhost:3000` en el navegador (`http://localhost:3000/admin` para el Panel de Administración).
