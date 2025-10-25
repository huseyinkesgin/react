import ilceRoutes from '@/routes/ilce';
import { useForm } from '@inertiajs/react';

interface Ilce {
    id: number;
    ilce_adi: string;
    sehir_id: number;
    aktif_mi: boolean;
}

interface Sehir {
    id: number;
    sehir_adi: string;
}

interface IlceEditProps {
    ilce: Ilce;
    sehirler: Sehir[];
    onSuccess?: () => void;
}

export default function IlceEdit({ ilce, sehirler, onSuccess }: IlceEditProps) {
    const { data, setData, errors, put, processing } = useForm({
        ilce_adi: ilce.ilce_adi,
        sehir_id: ilce.sehir_id.toString(), // String olarak tutuyoruz
        aktif_mi: ilce.aktif_mi
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        // Şehir ID'sini sayıya çevirerek gönderiyoruz
        put(ilceRoutes.update(ilce.id).url, {
            ilce_adi: data.ilce_adi,
            sehir_id: parseInt(data.sehir_id),
            aktif_mi: data.aktif_mi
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
                            value={data.sehir_id}
                            onChange={(e) => setData('sehir_id', e.currentTarget.value)}
                            className="form-select"
                        >
                            <option value="">Şehir Seçin</option>
                            {sehirler.map((sehir) => (
                                <option key={sehir.id} value={sehir.id}>
                                    {sehir.sehir_adi}
                                </option>
                            ))}
                        </select>
                        {errors.sehir_id && <div className="text-red-500 mt-1 text-xs">{errors.sehir_id}</div>}
                    </div>
                </div>

                <div className="form-group">
                    <div className="md:col-span-1">
                        <label htmlFor="ilce_adi" className="form-label">
                            İlçe Adı
                        </label>
                    </div>
                    <div className="md:col-span-2">
                        <input autoComplete='off'
                            type="text"
                            id="ilce_adi"
                            name="ilce_adi"
                            value={data.ilce_adi}
                            onChange={(e) => setData('ilce_adi', e.currentTarget.value)}
                            placeholder="İlçe Adı"
                            className="form-input"
                        />
                        {errors.ilce_adi && <div className="text-red-500 mt-1 text-xs">{errors.ilce_adi}</div>}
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