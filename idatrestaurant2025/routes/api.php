<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PlatoController;
use App\Http\Controllers\MesaController;
use App\Http\Controllers\ClienteController;
use App\Http\Controllers\ReservaController;

// RUTAS PARA LA CLASE PLATOS
Route::get('/listarplatos', [PlatoController::class, 'index']);
Route::post('/saveplatos', [PlatoController::class, 'store']);
Route::get('/platos/{id}', [PlatoController::class, 'show']);
Route::put('/platos/{id}', [PlatoController::class, 'update']);
Route::delete('/platos/{id}', [PlatoController::class, 'destroy']);

// RUTAS PARA LA CLASE MESAS
Route::get('/mesas', [MesaController::class, 'index']);
Route::get('/listarmesas', [MesaController::class, 'index']);
Route::post('/savemesas', [MesaController::class, 'store']);
Route::get('/mesas/{id}', [MesaController::class, 'show']);
Route::put('/mesas/{id}', [MesaController::class, 'update']);
Route::delete('/mesas/{id}', [MesaController::class, 'destroy']);
Route::post('/mesas/{id}/bloquear', [MesaController::class, 'bloquearTemporal']);
Route::post('/mesas/{id}/latido', [MesaController::class, 'latidoBloqueo']);
Route::post('/mesas/{id}/liberar', [MesaController::class, 'liberarBloqueo']);

// RUTAS PARA LA CLASE CLIENTES
Route::get('/clientes', [ClienteController::class, 'index']);
Route::post('/saveclientes', [ClienteController::class, 'store']);

// RUTAS PARA LA CLASE RESERVAS
Route::get('/listareservas', [ReservaController::class, 'index']);
Route::get('/reservas', [ReservaController::class, 'index']);
Route::post('/savereservas', [ReservaController::class, 'store']);
Route::get('/reservas/{id}', [ReservaController::class, 'show']);
Route::put('/reservas/{id}', [ReservaController::class, 'update']);
Route::delete('/reservas/{id}', [ReservaController::class, 'destroy']);

Route::get('/test', function () {
    return 'api funcionando';
});
