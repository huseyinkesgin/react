<?php

namespace App\Models\Lokasyon;

use App\Models\Lokasyon\Ilce;
use Illuminate\Database\Eloquent\Model;

class Sehir extends Model
{
    protected $table = 'sehirler';
    protected $fillable = [
        'sehir_adi',
        'plaka_kodu',
        'telefon_kodu',
        'bolgesi',
        'buyuksehir_mi',
        'aktif_mi'
    ];

    public function ilceler()
    {
        return $this->hasMany(Ilce::class, 'sehir_id', 'id');
    }


    public function scopeAktif($query)
    {
        return $query->where('aktif_mi', true);
    }

    public function scopePasif($query)
    {
        return $query->where('aktif_mi', false);
    }

    public function scopeBuyuksehir($query)
    {
        return $query->where('buyuksehir_mi', true);
    }

    public function scopeKucuksehir($query)
    {
        return $query->where('buyuksehir_mi', false);
    }
}
