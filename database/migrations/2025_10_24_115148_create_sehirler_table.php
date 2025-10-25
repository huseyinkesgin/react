<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('sehirler', function (Blueprint $table) {
            $table->id();
            $table->string('sehir_adi')->unique();
            $table->string('plaka_kodu')->unique();
            $table->string('telefon_kodu')->unique();
            $table->string('bolgesi');
            $table->boolean('buyuksehir_mi')->default(false);
            $table->boolean('aktif_mi')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sehirler');
    }
};
