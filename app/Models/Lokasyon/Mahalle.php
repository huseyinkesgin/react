<?php

namespace App\Models\Lokasyon;

use App\Models\Lokasyon\Ilce;
use Illuminate\Database\Eloquent\Model;

class Mahalle extends Model
{
    protected $table = 'mahalleler';
    protected $fillable = [
        'mahalle_adi',
        'ilce_id',
        'aktif_mi'
    ];

    public function ilce()
    {
        return $this->belongsTo(Ilce::class, 'ilce_id', 'id');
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
