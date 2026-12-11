<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use App\Models\Mesa;

class MesaController extends Controller
{
    private array $zonasLabels = [
        'salon' => 'Salón Principal',
        'terraza' => 'Terraza',
        'ventana' => 'Ventana',
        'vip' => 'VIP',
        'jardin' => 'Jardín de Invierno'
    ];

    /**
     * Asegura que existan las columnas de bloqueo temporal en la tabla `mesa`
     * y limpia bloqueos vencidos automáticamente.
     */
    private function asegurarColumnasYLimpiarBloqueos(): void
    {
        if (!Schema::hasColumn('mesa', 'bloqueo_expira')) {
            DB::statement("
                ALTER TABLE `mesa`
                    ADD COLUMN `bloqueo_expira` BIGINT NULL DEFAULT NULL AFTER `estadomesa`,
                    ADD COLUMN `bloqueo_fecha` VARCHAR(20) NULL DEFAULT NULL AFTER `bloqueo_expira`,
                    ADD COLUMN `bloqueo_hora` VARCHAR(20) NULL DEFAULT NULL AFTER `bloqueo_fecha`,
                    ADD COLUMN `bloqueo_token` VARCHAR(80) NULL DEFAULT NULL AFTER `bloqueo_hora`,
                    ADD COLUMN `bloqueo_latido` BIGINT NULL DEFAULT NULL AFTER `bloqueo_token`
            ");
        } elseif (!Schema::hasColumn('mesa', 'bloqueo_latido')) {
            DB::statement("
                ALTER TABLE `mesa`
                    ADD COLUMN `bloqueo_latido` BIGINT NULL DEFAULT NULL AFTER `bloqueo_token`
            ");
        }

        $ahora = time();
        $limiteLatido = $ahora - 14; // Si la pestaña del cliente se cerró hace >14s sin latido, se libera sola

        Mesa::whereNotNull('bloqueo_expira')
            ->where(function ($q) use ($ahora, $limiteLatido) {
                $q->where('bloqueo_expira', '<=', $ahora)
                  ->orWhere(function ($q2) use ($limiteLatido) {
                      $q2->whereNotNull('bloqueo_latido')
                         ->where('bloqueo_latido', '<=', $limiteLatido);
                  });
            })
            ->update([
                'bloqueo_expira' => null,
                'bloqueo_fecha' => null,
                'bloqueo_hora' => null,
                'bloqueo_token' => null,
                'bloqueo_latido' => null
            ]);
    }

    private function seedMesasExtraSiFaltan(): void
    {
        $flagPath = storage_path('app/mesas_extra_seeded.flag');
        if (file_exists($flagPath)) {
            return;
        }

        $extras = [
            [
                'codigoinventario' => 'M-11',
                'numeromesa' => 11,
                'nombremessa' => 'Ventana Panorámica 1',
                'zona' => 'ventana',
                'ubicacionmesa' => 'Ventana',
                'descripcionmesa' => 'Mesa luminosa junto al ventanal principal con vista directa a la avenida.',
                'cantidadsillas' => 2,
                'precioadelanto' => 35.00,
                'imagen' => 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80',
                'caracteristicas' => '',
                'estadomesa' => 'disponible',
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 1,
                'estadogeneral' => 1
            ],
            [
                'codigoinventario' => 'M-12',
                'numeromesa' => 12,
                'nombremessa' => 'Ventana Panorámica 2',
                'zona' => 'ventana',
                'ubicacionmesa' => 'Ventana',
                'descripcionmesa' => 'Amplia mesa junto al ventanal lateral con ambiente acogedor.',
                'cantidadsillas' => 4,
                'precioadelanto' => 45.00,
                'imagen' => 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
                'caracteristicas' => '',
                'estadomesa' => 'disponible',
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 1,
                'estadogeneral' => 1
            ],
            [
                'codigoinventario' => 'M-13',
                'numeromesa' => 13,
                'nombremessa' => 'Salón Familiar Roble 3',
                'zona' => 'salon',
                'ubicacionmesa' => 'Salón Principal',
                'descripcionmesa' => 'Mesa rectangular de roble macizo diseñada para reuniones familiares.',
                'cantidadsillas' => 6,
                'precioadelanto' => 60.00,
                'imagen' => 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80',
                'caracteristicas' => '',
                'estadomesa' => 'disponible',
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 1,
                'estadogeneral' => 1
            ],
            [
                'codigoinventario' => 'M-14',
                'numeromesa' => 14,
                'nombremessa' => 'Terraza Mirador',
                'zona' => 'terraza',
                'ubicacionmesa' => 'Terraza',
                'descripcionmesa' => 'Mesa esquinera en terraza abierta con pérgola de madera e iluminación cálida.',
                'cantidadsillas' => 4,
                'precioadelanto' => 55.00,
                'imagen' => 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=600&q=80',
                'caracteristicas' => '',
                'estadomesa' => 'disponible',
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 1,
                'estadogeneral' => 1
            ],
            [
                'codigoinventario' => 'M-15',
                'numeromesa' => 15,
                'nombremessa' => 'Jardín Orquídeas',
                'zona' => 'jardin',
                'ubicacionmesa' => 'Jardín de Invierno',
                'descripcionmesa' => 'Rincón privado rodeado de plantas naturales y luz cálida de jardín.',
                'cantidadsillas' => 6,
                'precioadelanto' => 65.00,
                'imagen' => 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=600&q=80',
                'caracteristicas' => '',
                'estadomesa' => 'disponible',
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 1,
                'estadogeneral' => 1
            ]
        ];

        foreach ($extras as $item) {
            if (!Mesa::where('codigoinventario', $item['codigoinventario'])->exists() &&
                !Mesa::where('nombremessa', $item['nombremessa'])->exists()) {
                Mesa::create($item);
            }
        }

        @file_put_contents($flagPath, date('Y-m-d H:i:s'));
    }

    public function index()
    {
        $this->asegurarColumnasYLimpiarBloqueos();
        $this->seedMesasExtraSiFaltan();
        $ahora = time();

        $mesas = Mesa::orderBy('numeromesa', 'asc')
            ->orderBy('idmesa', 'asc')
            ->get()
            ->map(function ($m) use ($ahora) {
                $arr = $m->toArray();
                $arr['segundos_bloqueo'] = ($m->bloqueo_expira && $m->bloqueo_expira > $ahora)
                    ? ($m->bloqueo_expira - $ahora)
                    : 0;
                return $arr;
            });

        return response()->json($mesas, 200);
    }

    /**
     * Activa un bloqueo temporal (10 minutos por defecto) cuando un cliente inicia la reserva de una mesa.
     */
    public function bloquearTemporal(Request $request, string $id)
    {
        $this->asegurarColumnasYLimpiarBloqueos();
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada.'], 404);
        }

        $ahora = time();
        $fecha = (string) $request->input('fecha', date('Y-m-d'));
        $hora = (string) $request->input('hora', '');
        $token = (string) $request->input('token', '');
        $duracion = (int) $request->input('duracion', 600);

        if (
            $mesa->bloqueo_expira &&
            $mesa->bloqueo_expira > $ahora &&
            $mesa->bloqueo_fecha === $fecha &&
            $mesa->bloqueo_hora === $hora &&
            $mesa->bloqueo_token !== $token
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Esta mesa acaba de entrar en bloqueo temporal porque otro cliente la está reservando en este momento.'
            ], 409);
        }

        $expira = $ahora + max(60, $duracion);
        $mesa->update([
            'bloqueo_expira' => $expira,
            'bloqueo_fecha' => $fecha,
            'bloqueo_hora' => $hora,
            'bloqueo_token' => $token,
            'bloqueo_latido' => $ahora
        ]);

        $arr = $mesa->fresh()->toArray();
        $arr['segundos_bloqueo'] = $expira - $ahora;

        return response()->json([
            'success' => true,
            'message' => 'Mesa bloqueada temporalmente para tu reserva.',
            'segundos_restantes' => $expira - $ahora,
            'data' => $arr
        ], 200);
    }

    /**
     * Renueva el latido (heartbeat) mientras el cliente permanece en el protocolo de reserva.
     * Si el cliente cierra la pestaña o sale sin avisar, el bloqueo expira automáticamente en segundos.
     */
    public function latidoBloqueo(Request $request, string $id)
    {
        $this->asegurarColumnasYLimpiarBloqueos();
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada.'], 404);
        }

        $ahora = time();
        $token = (string) $request->input('token', '');

        if ($mesa->bloqueo_expira && $mesa->bloqueo_expira > $ahora && (!$token || $mesa->bloqueo_token === $token)) {
            $mesa->update(['bloqueo_latido' => $ahora]);
        }

        return response()->json([
            'success' => true,
            'segundos_bloqueo' => ($mesa->bloqueo_expira && $mesa->bloqueo_expira > $ahora)
                ? ($mesa->bloqueo_expira - $ahora)
                : 0
        ], 200);
    }

    /**
     * Libera el bloqueo temporal inmediatamente si el cliente cancela, cierra, sale o se agota el tiempo.
     * Compatible con fetch JSON y navigator.sendBeacon (form-urlencoded o texto plano).
     */
    public function liberarBloqueo(Request $request, string $id)
    {
        $this->asegurarColumnasYLimpiarBloqueos();
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada.'], 404);
        }

        $payloadRaw = json_decode((string) $request->getContent(), true);
        $token = (string) ($request->input('token') ?? ($payloadRaw['token'] ?? ''));
        $forzar = (bool) ($request->input('forzar') ?? ($payloadRaw['forzar'] ?? false));

        if ($forzar || !$token || !$mesa->bloqueo_token || $mesa->bloqueo_token === $token) {
            $mesa->update([
                'bloqueo_expira' => null,
                'bloqueo_fecha' => null,
                'bloqueo_hora' => null,
                'bloqueo_token' => null,
                'bloqueo_latido' => null
            ]);
        }

        $arr = $mesa->fresh()->toArray();
        $arr['segundos_bloqueo'] = 0;

        return response()->json([
            'success' => true,
            'message' => 'Bloqueo temporal liberado.',
            'data' => $arr
        ], 200);
    }

    public function store(Request $request)
    {
        try {
            $this->asegurarColumnasYLimpiarBloqueos();

            $request->validate([
                'nombremessa' => 'required|string|max:100|unique:mesa,nombremessa',
                'numeromesa' => 'nullable|integer|min:1',
                'codigoinventario' => 'nullable|string|max:20|unique:mesa,codigoinventario',
                'zona' => 'required|string|max:50',
                'ubicacionmesa' => 'nullable|string|max:100',
                'descripcionmesa' => 'required|string',
                'cantidadsillas' => 'required|integer|min:1|max:30',
                'precioadelanto' => 'required|numeric|min:0',
                'imagen' => 'nullable|string',
                'caracteristicas' => 'nullable|string',
                'estadomesa' => 'nullable|string|in:disponible,proceso,ocupada',
                'estadogeneral' => 'nullable|integer|in:0,1'
            ], [
                'nombremessa.unique' => 'Ya existe una mesa registrada con ese nombre. Elige un nombre distinto.',
                'nombremessa.required' => 'El nombre de la mesa es obligatorio.',
                'codigoinventario.unique' => 'El código de inventario ya está siendo utilizado por otra mesa. Ingresa otro código (ej. M-16).',
                'descripcionmesa.required' => 'La descripción de la mesa es obligatoria.',
                'cantidadsillas.required' => 'La capacidad de personas es obligatoria.',
                'precioadelanto.required' => 'El precio de adelanto es obligatorio.'
            ]);

            $numero = $request->filled('numeromesa')
                ? (int) $request->numeromesa
                : ((int) Mesa::max('numeromesa') + 1);

            $codigo = $request->filled('codigoinventario')
                ? $request->codigoinventario
                : 'M-' . str_pad((string) $numero, 2, '0', STR_PAD_LEFT);

            $zona = $request->zona;
            $ubicacion = $request->filled('ubicacionmesa')
                ? $request->ubicacionmesa
                : ($this->zonasLabels[$zona] ?? 'Salón Principal');

            $mesa = Mesa::create([
                'codigoinventario' => $codigo,
                'numeromesa' => $numero,
                'nombremessa' => $request->nombremessa,
                'zona' => $zona,
                'ubicacionmesa' => $ubicacion,
                'descripcionmesa' => $request->descripcionmesa,
                'cantidadsillas' => (int) $request->cantidadsillas,
                'precioadelanto' => (float) $request->precioadelanto,
                'imagen' => $request->filled('imagen')
                    ? $request->imagen
                    : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
                'caracteristicas' => (string) $request->input('caracteristicas', ''),
                'estadomesa' => $request->input('estadomesa', 'disponible'),
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 1,
                'estadogeneral' => (int) $request->input('estadogeneral', 1)
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Mesa registrada correctamente',
                'data' => $mesa
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
                'message' => 'Datos duplicados o inválidos'
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al registrar la mesa.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function show(string $id)
    {
        $this->asegurarColumnasYLimpiarBloqueos();
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada'], 404);
        }

        return response()->json($mesa, 200);
    }

    public function update(Request $request, string $id)
    {
        try {
            $this->asegurarColumnasYLimpiarBloqueos();
            $mesa = Mesa::find($id);

            if (!$mesa) {
                return response()->json(['message' => 'Mesa no encontrada'], 404);
            }

            $request->validate([
                'nombremessa' => "sometimes|required|string|max:100|unique:mesa,nombremessa,{$id},idmesa",
                'numeromesa' => 'sometimes|required|integer|min:1',
                'codigoinventario' => "sometimes|required|string|max:20|unique:mesa,codigoinventario,{$id},idmesa",
                'zona' => 'sometimes|required|string|max:50',
                'ubicacionmesa' => 'nullable|string|max:100',
                'descripcionmesa' => 'sometimes|required|string',
                'cantidadsillas' => 'sometimes|required|integer|min:1|max:30',
                'precioadelanto' => 'sometimes|required|numeric|min:0',
                'imagen' => 'nullable|string',
                'caracteristicas' => 'nullable|string',
                'estadomesa' => 'sometimes|required|string|in:disponible,proceso,ocupada',
                'estadogeneral' => 'sometimes|required|integer|in:0,1'
            ], [
                'nombremessa.unique' => 'Ya existe otra mesa registrada con ese nombre.',
                'codigoinventario.unique' => 'El código de inventario ya pertenece a otra mesa.'
            ]);

            $datos = $request->only([
                'codigoinventario',
                'numeromesa',
                'nombremessa',
                'zona',
                'ubicacionmesa',
                'descripcionmesa',
                'cantidadsillas',
                'precioadelanto',
                'imagen',
                'caracteristicas',
                'estadomesa',
                'estadogeneral'
            ]);

            if (isset($datos['zona']) && empty($datos['ubicacionmesa'])) {
                $datos['ubicacionmesa'] = $this->zonasLabels[$datos['zona']] ?? 'Salón Principal';
            }

            $mesa->update($datos);

            return response()->json([
                'success' => true,
                'message' => 'Mesa actualizada correctamente',
                'data' => $mesa->fresh()
            ], 200);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
                'message' => 'Datos duplicados o inválidos'
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al actualizar la mesa.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy(string $id)
    {
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada'], 404);
        }

        $mesa->delete();

        return response()->json([
            'success' => true,
            'message' => 'Mesa eliminada correctamente'
        ], 200);
    }
}
