<?php

namespace App\Http\Controllers\Lokasyon;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Lokasyon\Mahalle;
use App\Models\Lokasyon\Ilce;
use App\Models\Lokasyon\Sehir;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class MahalleController extends Controller
{
    public function index(Request $request)
    {
        $query = Mahalle::with('ilce.sehir');

        // Arama filtresi
        if ($request->filled('search')) {
            $query->where('mahalle_adi', 'like', '%' . $request->search . '%');
        }

        // İlçe filtresi
        if ($request->filled('ilce_id')) {
            $query->where('ilce_id', $request->ilce_id);
        }

        // Aktiflik filtresi
        if ($request->filled('aktif')) {
            $query->where('aktif_mi', $request->aktif === 'true');
        }

        // Sayfalama
        $pageSize = $request->filled('pageSize') ? (int)$request->pageSize : 10;
        $mahalleler = $query->paginate($pageSize)->withQueryString();

        // Tüm ilçeler (filtre dropdown'ı için)
        $ilceler = Ilce::with('sehir')->get();
        $sehirler = Sehir::all();

        return Inertia::render('lokasyon/mahalle/MahalleAnasayfa', [
            'mahalleler' => $mahalleler,
            'ilceler' => $ilceler,
            'sehirler' => $sehirler,
        ]);
    }

    public function create()
    {
        $ilceler = Ilce::with('sehir')->get();
        $sehirler = Sehir::all();
        return Inertia::render('lokasyon/mahalle/MahalleCreate', [
            'ilceler' => $ilceler,
            'sehirler' => $sehirler,
        ]);
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'mahalle_adi' => 'required|max:255|min:2|unique:mahalleler,mahalle_adi',
            'ilce_id' => 'required|exists:ilceler,id',
            'aktif_mi' => 'boolean'
        ]);

        Mahalle::create($validatedData);

        return redirect()->back()->with('message', 'Mahalle başarılı bir şekilde eklendi');
    }

    public function edit($id)
    {
        $mahalle = Mahalle::findOrFail($id);
        $ilceler = Ilce::with('sehir')->get();
        $sehirler = Sehir::all();

        return Inertia::render('lokasyon/mahalle/MahalleEdit', [
            'mahalle' => $mahalle,
            'ilceler' => $ilceler,
            'sehirler' => $sehirler,
        ]);
    }

    public function update(Request $request, $id)
    {
        Log::info('Update request received for mahalle ID: ' . $id);
        Log::info('Update request data: ', $request->all());

        $validatedData = $request->validate([
            'mahalle_adi' => 'required|max:255|min:2|unique:mahalleler,mahalle_adi,' . $id,
            'ilce_id' => 'required|exists:ilceler,id',
            'aktif_mi' => 'boolean'
        ]);

        $mahalle = Mahalle::findOrFail($id);
        $mahalle->update($validatedData);

        return redirect()->back()->with('message', 'Mahalle güncellendi');
    }

    public function destroy($id)
    {
        $mahalle = Mahalle::findOrFail($id);
        $mahalle->delete();

        return redirect()->back()->with('message', 'Mahalle silindi');
    }
}
