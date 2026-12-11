<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Plato;

class PlatoController extends Controller
{
    public function index()
    {
        $platos = Plato::orderBy('idplato', 'asc')->get();
        return response()->json($platos, 200);
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'nombreplato' => 'required|string|max:150|unique:platos,nombreplato',
                'categoria' => 'required|string|max:50',
                'descripcion' => 'required|string',
                'precio' => 'required|numeric|min:0',
                'imagen' => 'nullable|string',
                'tiempopreparacion' => 'nullable|string|max:50',
                'esespecialidad' => 'nullable|integer|in:0,1',
                'estadoplato' => 'nullable|integer|in:0,1'
            ], [
                'nombreplato.unique' => 'Ya existe un plato registrado con ese nombre en la carta.',
                'nombreplato.required' => 'El nombre del plato es obligatorio.',
                'categoria.required' => 'La categoría del plato es obligatoria.',
                'descripcion.required' => 'La descripción del plato es obligatoria.',
                'precio.required' => 'El precio del plato es obligatorio.'
            ]);

            $esEspecialidad = $request->categoria === 'especialidades'
                ? 1
                : (int) $request->input('esespecialidad', 0);

            $objplato = Plato::create([
                'nombreplato' => $request->nombreplato,
                'categoria' => $request->categoria,
                'descripcion' => $request->descripcion,
                'precio' => $request->precio,
                'imagen' => $request->filled('imagen')
                    ? $request->imagen
                    : 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
                'tiempopreparacion' => $request->filled('tiempopreparacion')
                    ? $request->tiempopreparacion
                    : '15-20 min',
                'esespecialidad' => $esEspecialidad,
                'estadoplato' => (int) $request->input('estadoplato', 1)
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Plato registrado correctamente',
                'data' => $objplato
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
                'message' => 'Errores de validación'
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al registrar el plato.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function show($id)
    {
        $plato = Plato::find($id);

        if (!$plato) {
            return response()->json(['message' => 'Plato no encontrado'], 404);
        }

        return response()->json($plato, 200);
    }

    public function update(Request $request, $id)
    {
        try {
            $plato = Plato::find($id);

            if (!$plato) {
                return response()->json(['message' => 'Plato no encontrado'], 404);
            }

            $request->validate([
                'nombreplato' => "sometimes|required|string|max:150|unique:platos,nombreplato,{$id},idplato",
                'categoria' => 'sometimes|required|string|max:50',
                'descripcion' => 'sometimes|required|string',
                'precio' => 'sometimes|required|numeric|min:0',
                'imagen' => 'nullable|string',
                'tiempopreparacion' => 'nullable|string|max:50',
                'esespecialidad' => 'nullable|integer|in:0,1',
                'estadoplato' => 'nullable|integer|in:0,1'
            ], [
                'nombreplato.unique' => 'Ya existe otro plato registrado con ese nombre en la carta.',
                'nombreplato.required' => 'El nombre del plato es obligatorio.'
            ]);

            $datos = $request->only([
                'nombreplato',
                'categoria',
                'descripcion',
                'precio',
                'imagen',
                'tiempopreparacion',
                'esespecialidad',
                'estadoplato'
            ]);

            if (isset($datos['categoria']) && $datos['categoria'] === 'especialidades') {
                $datos['esespecialidad'] = 1;
            }

            $plato->update($datos);

            return response()->json([
                'success' => true,
                'message' => 'Plato actualizado correctamente',
                'data' => $plato->fresh()
            ], 200);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
                'message' => 'Errores de validación'
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al actualizar el plato.',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy(string $id)
    {
        $plato = Plato::find($id);

        if (!$plato) {
            return response()->json(['message' => 'Plato no encontrado'], 404);
        }

        $plato->delete();

        return response()->json([
            'success' => true,
            'message' => 'Plato eliminado correctamente'
        ], 200);
    }
}
