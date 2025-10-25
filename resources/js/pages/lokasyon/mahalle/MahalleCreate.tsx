import mahalleRoutes from '@/routes/mahalle';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';

interface Sehir {
    id: number;
    sehir_adi: string;
}

interface Ilce {
    id: number;
    ilce_adi: string;
    sehir_id: number;
}

interface MahalleCreateProps {
    ilceler: Ilce[];
    sehirler: Sehir[];
    onSuccess?: () => void;
}

export default function MahalleCreate({ ilceler = [], sehirler = [], onSuccess }: MahalleCreateProps) {
    const { data, setData, errors, post, reset, processing } = useForm({
        mahalle_adi: '',
        ilce_id: '',
        aktif_mi: false
    });

    const [selectedSehirId, setSelectedSehirId] = useState('');

    // Şehir seçildiğinde o şehre ait ilçeleri filtrele
    const filteredIlceler = selectedSehirId && ilceler
        ? ilceler.filter(ilce => ilce.sehir_id === parseInt(selectedSehirId))
        : [];

    function submit(e: React.FormEvent) {
        e.preventDefault();
        post(mahalleRoutes.store().url, {
            mahalle_adi: data.mahalle_adi,
            ilce_id: parseInt(data.ilce_id),
            aktif_mi: data.aktif_mi
        }, {
            onSuccess: () => {
                reset();
                if (onSuccess) onSuccess();
            },
        });
    }

    return (
        <div className="bg-gray-50 rounded border border-gray-400  p-3">
            <form onSubmit={submit}>
                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="sehir_id" className="form-label">
                            Şehir
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <select
                            id="sehir_id"
                            name="sehir_id"
                            value={selectedSehirId}
                            onChange={(e) => setSelectedSehirId(e.currentTarget.value)}
                            className="form-select"
                        >
                            <option value="">Şehir Seçin</option>
                            {sehirler && sehirler.map((sehir) => (
                                <option key={sehir.id} value={sehir.id}>
                                    {sehir.sehir_adi}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="ilce_id" className="form-label">
                            İlçe
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <select
                            id="ilce_id"
                            name="ilce_id"
                            value={data.ilce_id}
                            onChange={(e) => setData('ilce_id', e.currentTarget.value)}
                            className="form-select"
                            disabled={!selectedSehirId} // İlçe sadece şehir seçildikten sonra aktif olur
                        >
                            <option value="">İlçe Seçin</option>
                            {filteredIlceler && filteredIlceler.map((ilce) => (
                                <option key={ilce.id} value={ilce.id}>
                                    {ilce.ilce_adi}
                                </option>
                            ))}
                        </select>
                        {errors.ilce_id && <div className="text-red-500 mt-1 text-xs">{errors.ilce_id}</div>}
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="mahalle_adi" className="form-label">
                            Mahalle Adı
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <input autoComplete='off'
                            type="text"
                            id="mahalle_adi"
                            name="mahalle_adi"
                            value={data.mahalle_adi}
                            onChange={(e) => setData('mahalle_adi', e.currentTarget.value)}
                            placeholder="Mahalle Adı"
                            className="form-input"
                            disabled={!data.ilce_id} // Mahalle adı sadece ilçe seçildikten sonra aktif olur
                        />
                        {errors.mahalle_adi && <div className="text-red-500 mt-1 text-xs">{errors.mahalle_adi}</div>}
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
                            disabled={!data.ilce_id} // Aktiflik sadece ilçe seçildikten sonra aktif olur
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
                            disabled={processing || !data.ilce_id}
                            className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                        >
                            {processing ? 'Kaydediliyor...' : 'Kaydet'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}