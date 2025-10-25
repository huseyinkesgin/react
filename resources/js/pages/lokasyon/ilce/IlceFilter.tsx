import { useState, useEffect } from 'react';

interface Sehir {
    id: number;
    sehir_adi: string;
}

interface IlceFilterProps {
    sehirler: Sehir[];
    onFilterChange: (filters: {
        search: string;
        sehir_id: string;
        aktif: string;
        pageSize: number;
    }) => void;
}

const pageSizes = [5, 10, 20, 50, 100];

export default function IlceFilter({ sehirler, onFilterChange }: IlceFilterProps) {
    const [search, setSearch] = useState('');
    const [sehir_id, setSehirId] = useState('');
    const [aktif, setAktif] = useState('');
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        onFilterChange({
            search,
            sehir_id,
            aktif,
            pageSize
        });
    }, [search, sehir_id, aktif, pageSize]);

    const handleReset = () => {
        setSearch('');
        setSehirId('');
        setAktif('');
        setPageSize(10);
    };

    return (
        <div className="bg-gray-50 rounded border p-4 mb-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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
                        İlçe Ara
                    </label>
                    <input autoComplete='off'
                        type="text"
                        id="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="İlçe adı..."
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
                        {sehirler.map((sehir) => (
                            <option key={sehir.id} value={sehir.id}>
                                {sehir.sehir_adi}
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