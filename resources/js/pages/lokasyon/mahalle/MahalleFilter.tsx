import { useState, useEffect } from 'react';

interface Sehir {
    id: number;
    sehir_adi: string;
}

interface Ilce {
    id: number;
    ilce_adi: string;
    sehir_id: number;
}

interface MahalleFilterProps {
    ilceler: Ilce[];
    sehirler: Sehir[];
    onFilterChange: (filters: {
        search: string;
        ilce_id: string;
        aktif: string;
        pageSize: number;
    }) => void;
}

const pageSizes = [5, 10, 20, 50, 100];

export default function MahalleFilter({ ilceler = [], sehirler = [], onFilterChange }: MahalleFilterProps) {
    const [search, setSearch] = useState('');
    const [ilce_id, setIlceId] = useState('');
    const [aktif, setAktif] = useState('');
    const [pageSize, setPageSize] = useState(10);
    const [sehir_id, setSehirId] = useState('');

    // Şehir seçildiğinde o şehre ait ilçeleri filtrele
    const filteredIlceler = sehir_id && ilceler
        ? ilceler.filter(ilce => ilce.sehir_id === parseInt(sehir_id))
        : [];

    // Filtre değişikliklerini üst bileşene bildir
    useEffect(() => {
        if (onFilterChange) {
            onFilterChange({
                search,
                ilce_id,
                aktif,
                pageSize
            });
        }
    }, [search, ilce_id, aktif, pageSize, onFilterChange]);

    const handleReset = () => {
        setSearch('');
        setIlceId('');
        setAktif('');
        setPageSize(10);
        setSehirId('');
    };

    return (
        <div className="bg-gray-50 rounded border p-4 mb-4">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                    <label htmlFor="pageSize" className="form-label">
                        Sayfa Başına Kayıt
                    </label>
                    <select
                        id="pageSize"
                        value={pageSize}
                        onChange={(e) => setPageSize(Number(e.target.value))}
                        className="form-select"
                    >
                        {pageSizes.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="search" className="form-label">
                        Mahalle Ara
                    </label>
                    <input autoComplete='off'
                        type="text"
                        id="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Mahalle adı..."
                        className="form-input"
                    />
                </div>

                <div>
                    <label htmlFor="sehir_id" className="form-label">
                        Şehir
                    </label>
                    <select
                        id="sehir_id"
                        value={sehir_id}
                        onChange={(e) => setSehirId(e.target.value)}
                        className="form-select"
                    >
                        <option value="">Tüm Şehirler</option>
                        {sehirler && sehirler.map((sehir) => (
                            <option key={sehir.id} value={sehir.id}>
                                {sehir.sehir_adi}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="ilce_id" className="form-label">
                        İlçe
                    </label>
                    <select
                        id="ilce_id"
                        value={ilce_id}
                        onChange={(e) => setIlceId(e.target.value)}
                        className="form-select"
                        disabled={!sehir_id} // İlçe sadece şehir seçildikten sonra aktif olur
                    >
                        <option value="">Tüm İlçeler</option>
                        {filteredIlceler && filteredIlceler.map((ilce) => (
                            <option key={ilce.id} value={ilce.id}>
                                {ilce.ilce_adi}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="aktif" className="form-label">
                        Durum
                    </label>
                    <select
                        id="aktif"
                        value={aktif}
                        onChange={(e) => setAktif(e.target.value)}
                        className="form-select"
                    >
                        <option value="">Tümü</option>
                        <option value="true">Aktif</option>
                        <option value="false">Pasif</option>
                    </select>
                </div>

                <div className="flex items-end">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="btn-temizle text-sm"
                    >
                        Filtreyi Temizle
                    </button>
                </div>
            </div>
        </div>
    );
}