<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reserva extends Model
{
    protected $table = 'reserva';
    protected $primaryKey = 'idreserva';
    public $timestamps = false;

    protected $fillable = [
        'codigo',
        'nombre',
        'telefono',
        'correo',
        'dni',
        'cliente',
        'idmesa',
        'mesa',
        'mesa_codigo',
        'mesa_nombre',
        'zona_nombre',
        'fechareserva',
        'horainicio',
        'horafin',
        'cantidadpersonas',
        'motivo',
        'notas',
        'monto',
        'tipopago',
        'codigo_operacion',
        'estado',
        'fechasistema',
        'usuario',
        'estadoreserva'
    ];

    protected $casts = [
        'idreserva' => 'integer',
        'idmesa' => 'integer',
        'cantidadpersonas' => 'integer',
        'monto' => 'float'
    ];
}
