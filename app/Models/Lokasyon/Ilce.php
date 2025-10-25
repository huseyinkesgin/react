<?php

namespace App\Models\Lokasyon;

use App\Models\Lokasyon\Sehir;
use Illuminate\Database\Eloquent\Model;

class Ilce extends Model
{
    protected $table = 'ilceler';
    protected $fillable = [
        'ilce_adi',
        'sehir_id',
        'aktif_mi'
    ];

    public function sehir()
    {
        return $this->belongsTo(Sehir::class, 'sehir_id', 'id');
    }


    public function scopeAktif($query)
    {
        return $query->where('aktif_mi', true);
    }

    public function scopePasif($query)
    {
        return $query->where('aktif_mi', false);
    }
}
