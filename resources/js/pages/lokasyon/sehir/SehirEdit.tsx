import sehirRoutes from '@/routes/sehir';
import { useForm } from '@inertiajs/react';


interface Sehir {
    id: number;
    sehir_adi: string;
    plaka_kodu: string;
    telefon_kodu: string;
    bolgesi: string;
    buyuksehir_mi: boolean;
    aktif_mi: boolean;
}

interface SehirEditProps {
    sehir: Sehir;
    onSuccess?: () => void;
}

const bolgeler = [
    { value: 'Marmara', label: 'Marmara' },
    { value: 'Ege', label: 'Ege' },
    { value: 'Akdeniz', label: 'Akdeniz' },
    { value: 'İç Anadolu', label: 'İç Anadolu' },
    { value: 'Karadeniz', label: 'Karadeniz' },
    { value: 'Doğu Anadolu', label: 'Doğu Anadolu' },
    { value: 'Güneydoğu Anadolu', label: 'Güneydoğu Anadolu' },
];

export default function SehirEdit({ sehir, onSuccess }: SehirEditProps) {
    const { data, setData, errors, put, processing } = useForm({
        sehir_adi: sehir.sehir_adi,
        plaka_kodu: sehir.plaka_kodu,
        telefon_kodu: sehir.telefon_kodu,
        bolgesi: sehir.bolgesi,
        buyuksehir_mi: sehir.buyuksehir_mi,
        aktif_mi: sehir.aktif_mi
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        put(sehirRoutes.update(sehir.id).url, {
            preserveScroll: true,
            onSuccess: () => {
                if (onSuccess) onSuccess();
            },
        });
    }

    return (
        <div className="bg-gray-50 rounded border border-gray-400  p-3">
            <form onSubmit={submit}>
                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="sehir_adi" className="form-label">
                            Şehir Adı
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <input autoComplete='off'
                            type="text"
                            id="sehir_adi"
                            name="sehir_adi"
                            value={data.sehir_adi}
                            onChange={(e) => setData('sehir_adi', e.currentTarget.value)}
                            placeholder="Şehir Adı"
                            className="form-input"
                        />
                        {errors.sehir_adi && <div className="text-red-500 mt-1 text-xs">{errors.sehir_adi}</div>}
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="plaka_kodu" className="form-label">
                            Plaka Kodu
                        </label>
                    </div>
                    <div className="md:col-span-2">
                          <input autoComplete='off'
                            type="text"
                            id="plaka_kodu"
                            name="plaka_kodu"
                            value={data.plaka_kodu}
                            onChange={(e) => setData('plaka_kodu', e.currentTarget.value)}
                            placeholder="Plaka Kodu"
                            className="form-input"
                        />
                        {errors.plaka_kodu && <div className="text-red-500 mt-1 text-xs">{errors.plaka_kodu}</div>}
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="telefon_kodu" className="form-label">
                            Telefon Kodu
                        </label>
                    </div>
                    <div className="md:col-span-2">
                         <input autoComplete='off'
                            type="text"
                            id="telefon_kodu"
                            name="telefon_kodu"
                            value={data.telefon_kodu}
                            onChange={(e) => setData('telefon_kodu', e.currentTarget.value)}
                            placeholder="Telefon Kodu"
                            className="form-input"
                        />
                        {errors.telefon_kodu && <div className="text-red-500 mt-1 text-xs">{errors.telefon_kodu}</div>}
                    </div>
                </div>


                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="bolgesi" className="form-label">
                            Bölgesi
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <select
                            id="bolgesi"
                            name="bolgesi"
                            value={data.bolgesi}
                            onChange={(e) => setData('bolgesi', e.currentTarget.value)}
                            className="form-select"
                        >
                            <option value="">Bölge Seçin</option>
                            {bolgeler.map((bolge) => (
                                <option key={bolge.value} value={bolge.value}>
                                    {bolge.label}
                                </option>
                            ))}
                        </select>
                        {errors.bolgesi && <div className="text-red-500 mt-1 text-xs">{errors.bolgesi}</div>}
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label className="form-label">
                            Büyükşehir mi?
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <input
                            type="checkbox"
                            id="buyuksehir_mi"
                            name="buyuksehir_mi"
                            checked={data.buyuksehir_mi}
                            onChange={(e) => setData('buyuksehir_mi', e.currentTarget.checked)}
                            className="form-checkbox"
                        />
                        <label htmlFor="buyuksehir_mi" className="text-gray-700 ml-2 text-sm">
                            Büyükşehir
                        </label>
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label className="form-label">
                            Aktif mi?
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <input
                            type="checkbox"
                            id="aktif_mi"
                            name="aktif_mi"
                            checked={data.aktif_mi}
                            onChange={(e) => setData('aktif_mi', e.currentTarget.checked)}
                            className="form-checkbox"
                        />
                        <label htmlFor="aktif_mi" className="text-gray-700 ml-2 text-sm">
                            Aktif
                        </label>
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1"></div>
                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                        >
                            {processing ? 'Güncelleniyor...' : 'Güncelle'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}