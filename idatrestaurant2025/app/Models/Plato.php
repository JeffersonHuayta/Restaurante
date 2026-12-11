<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plato extends Model
{
    protected $table = 'platos';
    protected $primaryKey = 'idplato';
    public $timestamps = false;

    protected $fillable = [
        'idplato',
        'nombreplato',
        'categoria',
        'descripcion',
        'precio',
        'imagen',
        'tiempopreparacion',
        'esespecialidad',
        'estadoplato'
    ];

    protected $casts = [
        'idplato' => 'integer',
        'precio' => 'float',
        'esespecialidad' => 'integer',
        'estadoplato' => 'integer'
    ];
}
