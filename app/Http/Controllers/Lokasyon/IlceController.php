<?php

namespace App\Http\Controllers\Lokasyon;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Lokasyon\Ilce;
use App\Models\Lokasyon\Sehir;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class IlceController extends Controller
{
    public function index(Request $request)
    {
        $query = Ilce::with('sehir');

        // Arama filtresi
        if ($request->filled('search')) {
            $query->where('ilce_adi', 'like', '%' . $request->search . '%');
        }

        // Şehir filtresi
        if ($request->filled('sehir_id')) {
            $query->where('sehir_id', $request->sehir_id);
        }

        // Aktiflik filtresi
        if ($request->filled('aktif')) {
            $query->where('aktif_mi', $request->aktif === 'true');
        }

        // Sayfalama
        $pageSize = $request->filled('pageSize') ? (int)$request->pageSize : 10;
        $ilceler = $query->paginate($pageSize)->withQueryString();

        // Tüm şehirler (filtre dropdown'ı için)
        $sehirler = Sehir::all();

        return Inertia::render('lokasyon/ilce/IlceAnasayfa', [
            'ilceler' => $ilceler,
            'sehirler' => $sehirler,
        ]);
    }

    public function create()
    {
        $sehirler = Sehir::all();
        return Inertia::render('lokasyon/ilce/IlceCreate', [
            'sehirler' => $sehirler,
        ]);
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'ilce_adi' => 'required|max:255|min:2|unique:ilceler,ilce_adi',
            'sehir_id' => 'required|exists:sehirler,id',
            'aktif_mi' => 'boolean'
        ]);

        Ilce::create($validatedData);

        return redirect()->back()->with('message', 'İlçe başarılı bir şekilde eklendi');
    }

    public function edit($id)
    {
        $ilce = Ilce::findOrFail($id);
        $sehirler = Sehir::all();

        return Inertia::render('lokasyon/ilce/IlceEdit', [
            'ilce' => $ilce,
            'sehirler' => $sehirler,
        ]);
    }

    public function update(Request $request, $id)
    {
        Log::info('Update request received for ilce ID: ' . $id);
        Log::info('Update request data: ', $request->all());

        $validatedData = $request->validate([
            'ilce_adi' => 'required|max:255|min:2|unique:ilceler,ilce_adi,' . $id,
            'sehir_id' => 'required|exists:sehirler,id',
            'aktif_mi' => 'boolean'
        ]);

        $ilce = Ilce::findOrFail($id);
        $ilce->update($validatedData);

        return redirect()->back()->with('message', 'İlçe güncellendi');
    }

    public function destroy($id)
    {
        $ilce = Ilce::findOrFail($id);
        $ilce->delete();

        return redirect()->back()->with('message', 'İlçe silindi');
    }
}
