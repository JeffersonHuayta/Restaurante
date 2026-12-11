<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mesa extends Model
{
    protected $table = 'mesa';
    protected $primaryKey = 'idmesa';
    public $timestamps = false;

    protected $fillable = [
        'idmesa',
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
        'bloqueo_expira',
        'bloqueo_fecha',
        'bloqueo_hora',
        'bloqueo_token',
        'bloqueo_latido',
        'fecharegistro',
        'usuario',
        'estadouso',
        'estadogeneral'
    ];

    protected $casts = [
        'idmesa' => 'integer',
        'numeromesa' => 'integer',
        'cantidadsillas' => 'integer',
        'precioadelanto' => 'float',
        'bloqueo_expira' => 'integer',
        'bloqueo_latido' => 'integer',
        'estadouso' => 'integer',
        'estadogeneral' => 'integer'
    ];
}
