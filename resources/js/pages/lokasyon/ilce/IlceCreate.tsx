import ilceRoutes from '@/routes/ilce';
import { useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

interface Sehir {
  id: number;
  sehir_adi: string;
}

interface IlceCreateProps {
  sehirler: Sehir[];
  onSuccess?: () => void;
}

export default function IlceCreate({ sehirler, onSuccess }: IlceCreateProps) {
  const { data, setData, errors, post, reset, processing } = useForm({
    ilce_adi: '',
    sehir_id: '',
    aktif_mi: false
  });

  const [selectedSehirId, setSelectedSehirId] = useState('');

  // Şehir seçildiğinde form verisini güncelle
  useEffect(() => {
    setData('sehir_id', selectedSehirId);
  }, [selectedSehirId]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(ilceRoutes.store().url, {
      preserveScroll: true,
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
              disabled={!selectedSehirId} // İlçe adı sadece şehir seçildikten sonra aktif olur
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
              disabled={!selectedSehirId} // Aktiflik sadece şehir seçildikten sonra aktif olur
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
              disabled={processing || !selectedSehirId}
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