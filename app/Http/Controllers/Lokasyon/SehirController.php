<?php

namespace App\Http\Controllers\Lokasyon;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Lokasyon\Sehir;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class SehirController extends Controller
{
    public function index(Request $request)
    {
        $query = Sehir::query();

        // Arama filtresi
        if ($request->filled('search')) {
            $query->where('sehir_adi', 'like', '%' . $request->search . '%');
        }

        // Bölge filtresi
        if ($request->filled('bolge')) {
            $query->where('bolgesi', $request->bolge);
        }

        // Büyükşehir filtresi
        if ($request->filled('buyuksehir')) {
            $query->where('buyuksehir_mi', $request->buyuksehir === 'true');
        }

        // Aktiflik filtresi
        if ($request->filled('aktif')) {
            $query->where('aktif_mi', $request->aktif === 'true');
        }

        // Sayfalama
        $pageSize = $request->filled('pageSize') ? (int)$request->pageSize : 10;
        $sehirler = $query->paginate($pageSize)->withQueryString();

        return Inertia::render('lokasyon/sehir/SehirAnasayfa', [
            'sehirler' => $sehirler,
        ]);
    }

    public function create()
    {
        return Inertia::render('lokasyon/sehir/SehirCreate');
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'sehir_adi' => 'required|max:255|min:3|unique:sehirler,sehir_adi',
            'plaka_kodu' => 'nullable|unique:sehirler,plaka_kodu',
            'telefon_kodu' => 'nullable|unique:sehirler,telefon_kodu',
            'bolgesi' => 'nullable',
            'buyuksehir_mi' => 'boolean',
            'aktif_mi' => 'boolean'
        ]);

        Sehir::create($validatedData);

        return redirect()->route('sehir.index')->with('message', 'Şehir başarılı bir şekilde eklendi');
    }

    public function edit($id)
    {
        $sehir = Sehir::findOrFail($id);
        return Inertia::render('lokasyon/sehir/SehirEdit', [
            'sehir' => $sehir,
        ]);
    }

    public function update(Request $request, $id)
    {
        // You need this for encountering Log the incoming request data
        // And you can view this logs at storage/logs/laravel.log
        Log::info('Update request received for sehir ID: ' . $id);
        Log::info('Update request data: ', $request->all());

        $validatedData = $request->validate([
            'sehir_adi' => 'required|max:255|min:3|unique:sehirler,sehir_adi,' . $id,
            'plaka_kodu' => 'nullable|unique:sehirler,plaka_kodu,' . $id,
            'telefon_kodu' => 'nullable|unique:sehirler,telefon_kodu,' . $id,
            'bolgesi' => 'nullable',
            'buyuksehir_mi' => 'boolean',
            'aktif_mi' => 'boolean'
        ]);

        $sehir = Sehir::findOrFail($id);
        $sehir->update($validatedData);

        return redirect()->route('sehir.index')->with('message', 'Şehir updated successfully');
    }

    public function destroy($id)
    {
        $sehir = Sehir::findOrFail($id);
        $sehir->delete();

        // You can also use redirect()->route('your_directory')
        return redirect()->route('sehir.index')->with('message', 'Şehir deleted successfully');
    }
}
