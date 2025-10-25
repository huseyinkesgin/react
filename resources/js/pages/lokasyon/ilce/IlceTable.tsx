import { Link } from '@inertiajs/react';
import ilce from '@/routes/ilce';
import { router } from '@inertiajs/react';

interface Ilce {
    id: number;
    sehir_id: number;
    ilce_adi: string;
    aktif_mi: boolean;
}

interface IlceData {
    data: Ilce[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Sehir {
    id: number;
    sehir_adi: string;
}

interface IlceTableProps {
    ilceler: IlceData;
    sehirler: Sehir[];
    onEdit: (ilce: Ilce) => void;
    currentPageSize?: number;
    onPageChange?: (url: string, pageSize: number) => void;
}

export default function IlceTable({
    ilceler,
    sehirler,
    onEdit,
    currentPageSize = 10,
    onPageChange
}: IlceTableProps) {
    // Şehir ID'sinden şehir adını bulmak için yardımcı fonksiyon
    const getSehirAdi = (sehirId: number) => {
        const sehir = sehirler.find(s => s.id === sehirId);
        return sehir ? sehir.sehir_adi : '';
    };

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
                            <th className="th-class">Şehir</th>
                            <th className="th-class">İlçe Adı</th>
                            <th className="th-class">Durum</th>
                            <th className="th-class">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ilceler.data.map((ilceItem) => (
                            <tr className="hover:bg-gray-50 cursor-pointer" key={ilceItem.id}>
                                <td className="td-class">{getSehirAdi(ilceItem.sehir_id)}</td>
                                <td className="td-class">{ilceItem.ilce_adi}</td>
                                <td className="td-class">
                                    {ilceItem.aktif_mi ? (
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
                                        onClick={() => onEdit(ilceItem)}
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
                                        href={ilce.destroy(ilceItem.id).url}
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
            {ilceler.links.length > 3 && (
                <div className="flex justify-center mt-4">
                    <nav className="inline-flex">
                        {ilceler.links.map((link, index) => (
                            <button
                                key={index}
                                onClick={() => handlePageChange(link.url || '')}
                                disabled={!link.url}
                                className={`px-3 py-0.5 text-sm font-medium ${link.active
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                    } ${index === 0 ? 'rounded-l-md' : ''} ${index === ilceler.links.length - 1 ? 'rounded-r-md' : ''} border border-gray-300`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </nav>
                </div>
            )}
        </div>
    );
}