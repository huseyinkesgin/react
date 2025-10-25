import { Link } from '@inertiajs/react';
import sehir from '@/routes/sehir';
import { router } from '@inertiajs/react';

interface Sehir {
    id: number;
    sehir_adi: string;
    plaka_kodu: string;
    telefon_kodu: string;
    bolgesi: string;
    buyuksehir_mi: boolean;
    aktif_mi: boolean;
}

interface SehirData {
    data: Sehir[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface SehirTableProps {
    sehirler: SehirData;
    onEdit: (sehir: Sehir) => void;
    currentPageSize?: number;
    onPageChange?: (url: string, pageSize: number) => void;
}

export default function SehirTable({
    sehirler,
    onEdit,
    currentPageSize = 10,
    onPageChange
}: SehirTableProps) {
    const handlePageChange = (url: string) => {
        if (!url) return;

        if (onPageChange) {
            onPageChange(url, currentPageSize);
        } else {
            // Varsayılan sayfalama davranışı
            router.get(url);
        }
    };

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table-container">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="th-class">Şehir Adı</th>
                            <th className="th-class">Plaka Kodu</th>
                            <th className="th-class">Telefon Kodu</th>
                            <th className="th-class">Bölgesi</th>
                            <th className="th-class">Büyükşehir</th>
                            <th className="th-class">Durum</th>
                            <th className="th-class">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sehirler.data.map((sehirItem) => (
                            <tr className="hover:bg-gray-50 cursor-pointer" key={sehirItem.id}>
                                <td className="td-class">{sehirItem.sehir_adi}</td>
                                <td className="td-class">{sehirItem.plaka_kodu}</td>
                                <td className="td-class">{sehirItem.telefon_kodu}</td>
                                <td className="td-class">{sehirItem.bolgesi}</td>
                                <td className="td-class">
                                    {sehirItem.buyuksehir_mi ? (
                                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                            Büyükşehir
                                        </span>
                                    ) : (
                                        <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                            İlçe
                                        </span>
                                    )}
                                </td>
                                <td className="td-class">
                                    {sehirItem.aktif_mi ? (
                                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                            Aktif
                                        </span>
                                    ) : (
                                        <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                            Pasif
                                        </span>
                                    )}
                                </td>
                                <td className="td-class">
                                    <button
                                        className="btn-duzenle"
                                        onClick={() => onEdit(sehirItem)}
                                    >
                                        Düzenle
                                    </button>
                                    <Link
                                        className="btn-sil"
                                        method="delete"
                                        onClick={(e) => {
                                            if (!confirm('Silmek istediğinize emin misiniz?')) {
                                                e.preventDefault();
                                            }
                                        }}
                                        href={sehir.destroy(sehirItem.id).url}
                                    >
                                        Sil
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Sayfalama */}
            {sehirler.links.length > 3 && (
                <div className="flex justify-center mt-4">
                    <nav className="inline-flex">
                        {sehirler.links.map((link, index) => (
                            <button
                                key={index}
                                onClick={() => handlePageChange(link.url || '')}
                                disabled={!link.url}
                                className={`px-3 py-0.5 text-sm font-medium ${link.active
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                    } ${index === 0 ? 'rounded-l-md' : ''} ${index === sehirler.links.length - 1 ? 'rounded-r-md' : ''} border border-gray-300`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </nav>
                </div>
            )}
        </div>
    );
}