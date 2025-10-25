import AppLayout from '@/layouts/app-layout';
import mahalle from '@/routes/mahalle';
import { type BreadcrumbItem } from '@/types';
import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog';
import MahalleCreate from './MahalleCreate';
import MahalleEdit from './MahalleEdit';
import MahalleFilter from './MahalleFilter';
import MahalleTable from './MahalleTable';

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
    meta: {
        current_page: number;
        from: number;
        last_page: number;
        per_page: number;
        to: number;
        total: number;
    };
}

interface Ilce {
    id: number;
    ilce_adi: string;
    sehir_id: number;
}

interface Sehir {
    id: number;
    sehir_adi: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Mahalleler',
        href: mahalle.index().url,
    },
];

export default function Mahalleler({ mahalleler, ilceler, sehirler }: { mahalleler: MahalleData; ilceler: Ilce[]; sehirler: Sehir[] }) {
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [editingMahalle, setEditingMahalle] = useState<Mahalle | null>(null);
    const [filters, setFilters] = useState({
        search: '',
        ilce_id: '',
        aktif: '',
        pageSize: 10
    });

    const handleCreateSuccess = () => {
        setIsCreateDialogOpen(false);
        // Sayfayı yeniden yükleyebilir veya verileri yeniden çekebiliriz
        window.location.reload();
    };

    const handleEditSuccess = () => {
        setEditingMahalle(null);
        // Sayfayı yeniden yükleyebilir veya verileri yeniden çekebiliriz
        window.location.reload();
    };

    const handleFilterChange = (newFilters: typeof filters) => {
        setFilters(newFilters);
    };

    // Filtrelere göre verileri yeniden çek
    useEffect(() => {
        const queryParams = new URLSearchParams();

        if (filters.search) queryParams.append('search', filters.search);
        if (filters.ilce_id) queryParams.append('ilce_id', filters.ilce_id);
        if (filters.aktif !== '') queryParams.append('aktif', filters.aktif);
        queryParams.append('pageSize', filters.pageSize.toString());

        router.get(mahalle.index().url, Object.fromEntries(queryParams), {
            preserveState: true,
            preserveScroll: true,
        });
    }, [filters]);

    // Sayfalama bağlantılarını işlerken mevcut filtreleri koru
    const handlePageChange = (url: string, pageSize: number) => {
        if (!url) return;

        // URL'den mevcut query parametrelerini al
        const urlObj = new URL(url);
        const searchParams = new URLSearchParams(urlObj.search);

        // Mevcut filtre değerlerini koru
        if (!searchParams.has('pageSize')) {
            searchParams.set('pageSize', pageSize.toString());
        }

        if (!searchParams.has('search') && filters.search) {
            searchParams.set('search', filters.search);
        }

        if (!searchParams.has('ilce_id') && filters.ilce_id) {
            searchParams.set('ilce_id', filters.ilce_id);
        }

        if (!searchParams.has('aktif') && filters.aktif !== '') {
            searchParams.set('aktif', filters.aktif);
        }

        // Yeni URL oluştur
        const newUrl = `${urlObj.pathname}?${searchParams.toString()}`;
        router.get(newUrl, {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-lg font-bold">Mahalleler</h1>
                    <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                        <DialogTrigger asChild>
                            <button className="bg-gray-900 text-white font-bold  px-4 py-0.5 rounded hover:bg-gray-950">
                                Yeni Mahalle Ekle
                            </button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                            <DialogHeader>
                                <DialogTitle>Yeni Mahalle Ekle</DialogTitle>
                            </DialogHeader>
                            <MahalleCreate ilceler={ilceler} sehirler={sehirler} onSuccess={handleCreateSuccess} />
                        </DialogContent>
                    </Dialog>
                </div>

                <MahalleFilter ilceler={ilceler} sehirler={sehirler} onFilterChange={handleFilterChange} />

                <MahalleTable
                    mahalleler={mahalleler}
                    ilceler={ilceler}
                    onEdit={(mahalleItem: Mahalle) => setEditingMahalle(mahalleItem)}
                    currentPageSize={filters.pageSize}
                    onPageChange={handlePageChange}
                />

                {/* Edit Dialog */}
                <Dialog open={!!editingMahalle} onOpenChange={(open) => !open && setEditingMahalle(null)}>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>Mahalle Düzenle</DialogTitle>
                        </DialogHeader>
                        {editingMahalle && (
                            <MahalleEdit
                                mahalle={editingMahalle}
                                ilceler={ilceler}
                                sehirler={sehirler}
                                onSuccess={handleEditSuccess}
                            />
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}