<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use App\Models\Reserva;

class ReservaController extends Controller
{
    /**
     * Asegura que la tabla `reserva` en MySQL tenga las columnas necesarias
     * para almacenar reservas completas desde la web y el Panel Admin.
     */
    private function ensureTablaReservas(): void
    {
        if (Schema::hasColumn('reserva', 'codigo')) {
            return;
        }

        DB::statement("
            ALTER TABLE `reserva`
                MODIFY COLUMN `cliente` INT(11) NULL DEFAULT NULL,
                MODIFY COLUMN `mesa` INT(11) NULL DEFAULT NULL,
                MODIFY COLUMN `horafin` VARCHAR(20) NULL DEFAULT NULL,
                MODIFY COLUMN `motivo` VARCHAR(200) NULL DEFAULT '',
                MODIFY COLUMN `tipopago` VARCHAR(50) NOT NULL DEFAULT 'YAPE',
                MODIFY COLUMN `fechasistema` DATE NOT NULL DEFAULT (CURRENT_DATE),
                MODIFY COLUMN `usuario` INT(2) NOT NULL DEFAULT 1,
                MODIFY COLUMN `estadoreserva` INT(2) NOT NULL DEFAULT 1,
                ADD COLUMN `codigo` VARCHAR(30) NULL AFTER `idreserva`,
                ADD COLUMN `nombre` VARCHAR(150) NOT NULL DEFAULT '' AFTER `codigo`,
                ADD COLUMN `telefono` VARCHAR(30) NOT NULL DEFAULT '' AFTER `nombre`,
                ADD COLUMN `correo` VARCHAR(150) NOT NULL DEFAULT '' AFTER `telefono`,
                ADD COLUMN `dni` VARCHAR(20) NULL AFTER `correo`,
                ADD COLUMN `idmesa` INT(11) NULL AFTER `dni`,
                ADD COLUMN `mesa_codigo` VARCHAR(20) NULL AFTER `idmesa`,
                ADD COLUMN `mesa_nombre` VARCHAR(100) NOT NULL DEFAULT '' AFTER `mesa_codigo`,
                ADD COLUMN `zona_nombre` VARCHAR(100) NULL AFTER `mesa_nombre`,
                ADD COLUMN `notas` TEXT NULL AFTER `motivo`,
                ADD COLUMN `monto` DECIMAL(10,2) NOT NULL DEFAULT 0.00 AFTER `notas`,
                ADD COLUMN `codigo_operacion` VARCHAR(60) NULL AFTER `tipopago`,
                ADD COLUMN `estado` VARCHAR(30) NOT NULL DEFAULT 'Confirmada' AFTER `codigo_operacion`
        ");

        DB::statement("
            UPDATE `reserva`
            SET `codigo` = CONCAT('#RES-', 1000 + `idreserva`),
                `nombre` = IF(`nombre` = '', 'Cliente Registrado', `nombre`),
                `mesa_nombre` = IF(`mesa_nombre` = '', CONCAT('Mesa ', COALESCE(`mesa`, 1)), `mesa_nombre`),
                `notas` = COALESCE(`notas`, `motivo`)
            WHERE `codigo` IS NULL OR `codigo` = ''
        ");
    }

    public function index()
    {
        try {
            $this->ensureTablaReservas();
            $reservas = Reserva::orderBy('idreserva', 'desc')->get();
            return response()->json($reservas, 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al listar reservas.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $this->ensureTablaReservas();

            $request->validate([
                'nombre' => 'required|string|max:150',
                'telefono' => 'required|string|max:30',
                'correo' => 'nullable|string|max:150',
                'fechareserva' => 'required|date',
                'horainicio' => 'required|string|max:20',
                'cantidadpersonas' => 'required|integer|min:1',
                'mesa_nombre' => 'required|string|max:100'
            ]);

            $codigo = $request->filled('codigo')
                ? $request->codigo
                : '#RES-' . rand(1000, 9999);

            $notas = $request->input('notas', $request->input('notasAdicionales', ''));

            $reserva = Reserva::create([
                'codigo' => $codigo,
                'nombre' => $request->nombre,
                'telefono' => $request->telefono,
                'correo' => $request->input('correo', $request->input('email', '')),
                'dni' => $request->input('dni', ''),
                'cliente' => $request->input('cliente', 1),
                'idmesa' => $request->input('idmesa', null),
                'mesa' => $request->input('idmesa', 1),
                'mesa_codigo' => $request->input('mesa_codigo', ''),
                'mesa_nombre' => $request->mesa_nombre,
                'zona_nombre' => $request->input('zona_nombre', 'Salón Principal'),
                'fechareserva' => $request->fechareserva,
                'horainicio' => $request->horainicio,
                'horafin' => $request->input('horafin', $request->horainicio),
                'cantidadpersonas' => (int) $request->cantidadpersonas,
                'motivo' => mb_substr((string) $notas, 0, 190),
                'notas' => $notas,
                'monto' => (float) $request->input('monto', 0),
                'tipopago' => strtoupper((string) $request->input('tipopago', 'YAPE')),
                'codigo_operacion' => $request->input('codigo_operacion', ''),
                'estado' => $request->input('estado', 'Confirmada'),
                'fechasistema' => date('Y-m-d'),
                'usuario' => 1,
                'estadoreserva' => 1
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Reserva registrada correctamente en la base de datos',
                'data' => $reserva
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
                'message' => 'Errores de validación en la reserva'
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al registrar la reserva.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function show(string $id)
    {
        $this->ensureTablaReservas();
        $reserva = Reserva::find($id);
        if (!$reserva) {
            return response()->json(['message' => 'Reserva no encontrada'], 404);
        }
        return response()->json($reserva, 200);
    }

    public function update(Request $request, string $id)
    {
        try {
            $this->ensureTablaReservas();
            $reserva = Reserva::find($id);

            if (!$reserva) {
                return response()->json(['message' => 'Reserva no encontrada'], 404);
            }

            $datos = $request->only([
                'nombre',
                'telefono',
                'correo',
                'dni',
                'fechareserva',
                'horainicio',
                'cantidadpersonas',
                'mesa_nombre',
                'zona_nombre',
                'notas',
                'monto',
                'tipopago',
                'estado'
            ]);

            if (isset($datos['estado'])) {
                $datos['estadoreserva'] = $datos['estado'] === 'Cancelada' ? 0 : 1;
                if ($datos['estado'] === 'Cancelada' && $reserva->idmesa && Schema::hasColumn('mesa', 'bloqueo_expira')) {
                    DB::table('mesa')
                        ->where('idmesa', $reserva->idmesa)
                        ->update([
                            'bloqueo_expira' => null,
                            'bloqueo_fecha' => null,
                            'bloqueo_hora' => null,
                            'bloqueo_token' => null
                        ]);
                }
            }

            $reserva->update($datos);

            return response()->json([
                'success' => true,
                'message' => 'Reserva actualizada correctamente',
                'data' => $reserva->fresh()
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al actualizar la reserva.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy(string $id)
    {
        $this->ensureTablaReservas();
        $reserva = Reserva::find($id);

        if (!$reserva) {
            return response()->json(['message' => 'Reserva no encontrada'], 404);
        }

        $reserva->delete();

        return response()->json([
            'success' => true,
            'message' => 'Reserva eliminada correctamente'
        ], 200);
    }
}
