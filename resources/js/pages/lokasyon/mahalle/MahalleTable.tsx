import { Link } from '@inertiajs/react';
import mahalle from '@/routes/mahalle';
import { router } from '@inertiajs/react';

interface Mahalle {
    id: number;
    ilce_id: number;
    mahalle_adi: string;
    aktif_mi: boolean;
}

interface MahalleData {
    data: Mahalle[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Ilce {
    id: number;
    ilce_adi: string;
}

interface MahalleTableProps {
    mahalleler: MahalleData;
    ilceler: Ilce[];
    onEdit: (mahalle: Mahalle) => void;
    currentPageSize?: number;
    onPageChange?: (url: string, pageSize: number) => void;
}

export default function MahalleTable({
    mahalleler,
    ilceler,
    onEdit,
    currentPageSize = 10,
    onPageChange
}: MahalleTableProps) {
    // İlçe ID'sinden ilçe adını bulmak için yardımcı fonksiyon
    const getIlceAdi = (ilceId: number) => {
        const ilce = ilceler.find(i => i.id === ilceId);
        return ilce ? ilce.ilce_adi : '';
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
                            <th className="th-class">İlçe</th>
                            <th className="th-class">Mahalle Adı</th>
                            <th className="th-class">Durum</th>
                            <th className="th-class">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mahalleler.data.map((mahalleItem) => (
                            <tr className="hover:bg-gray-50 cursor-pointer" key={mahalleItem.id}>
                                <td className="td-class">{getIlceAdi(mahalleItem.ilce_id)}</td>
                                <td className="td-class">{mahalleItem.mahalle_adi}</td>
                                <td className="td-class">
                                    {mahalleItem.aktif_mi ? (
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
                                        onClick={() => onEdit(mahalleItem)}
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
                                        href={mahalle.destroy(mahalleItem.id).url}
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
            {mahalleler.links.length > 3 && (
                <div className="flex justify-center mt-4">
                    <nav className="inline-flex">
                        {mahalleler.links.map((link, index) => (
                            <button
                                key={index}
                                onClick={() => handlePageChange(link.url || '')}
                                disabled={!link.url}
                                className={`px-3 py-0.5 text-sm font-medium ${link.active
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                    } ${index === 0 ? 'rounded-l-md' : ''} ${index === mahalleler.links.length - 1 ? 'rounded-r-md' : ''} border border-gray-300`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </nav>
                </div>
            )}
        </div>
    );
}