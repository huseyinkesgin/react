import { useState, useEffect } from 'react';

interface SehirFilterProps {
    onFilterChange: (filters: {
        search: string;
        bolge: string;
        buyuksehir: string;
        aktif: string;
        pageSize: number;
    }) => void;
}

const bolgeler = [
    { value: '', label: 'Tüm Bölgeler' },
    { value: 'Marmara', label: 'Marmara' },
    { value: 'Ege', label: 'Ege' },
    { value: 'Akdeniz', label: 'Akdeniz' },
    { value: 'İç Anadolu', label: 'İç Anadolu' },
    { value: 'Karadeniz', label: 'Karadeniz' },
    { value: 'Doğu Anadolu', label: 'Doğu Anadolu' },
    { value: 'Güneydoğu Anadolu', label: 'Güneydoğu Anadolu' },
];

const pageSizes = [5, 10, 20, 50, 100];

export default function SehirFilter({ onFilterChange }: SehirFilterProps) {
    const [search, setSearch] = useState('');
    const [bolge, setBolge] = useState('');
    const [buyuksehir, setBuyuksehir] = useState('');
    const [aktif, setAktif] = useState('');
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        onFilterChange({
            search,
            bolge,
            buyuksehir,
            aktif,
            pageSize
        });
    }, [search, bolge, buyuksehir, aktif, pageSize]);

    const handleReset = () => {
        setSearch('');
        setBolge('');
        setBuyuksehir('');
        setAktif('');
        setPageSize(10);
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
                        Şehir Ara
                    </label>
                    <input autoComplete='off'
                        type="text"
                        id="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Şehir adı..."
                        className="form-input"
                    />
                </div>

                <div>
                    <label htmlFor="bolge" className="form-label">
                        Bölge
                    </label>
                    <select
                        id="bolge"
                        value={bolge}
                        onChange={(e) => setBolge(e.target.value)}
                        className="form-select"
                    >
                        {bolgeler.map((b) => (
                            <option key={b.value} value={b.value}>
                                {b.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="buyuksehir" className="form-label">
                        Büyükşehir
                    </label>
                    <select
                        id="buyuksehir"
                        value={buyuksehir}
                        onChange={(e) => setBuyuksehir(e.target.value)}
                        className="form-select"
                    >
                        <option value="">Tümü</option>
                        <option value="true">Evet</option>
                        <option value="false">Hayır</option>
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