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
        Schema::create('mahalleler', function (Blueprint $table) {
            $table->id();
            $table->string('mahalle_adi')->unique();
            $table->foreignId('ilce_id')->index();
            $table->boolean('aktif_mi')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mahalleler');
    }
};
