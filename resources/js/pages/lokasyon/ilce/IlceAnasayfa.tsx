import AppLayout from '@/layouts/app-layout';
import ilce from '@/routes/ilce';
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
import IlceCreate from './IlceCreate';
import IlceEdit from './IlceEdit';
import IlceFilter from './IlceFilter';
import IlceTable from './IlceTable';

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
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
  };
}

interface Sehir {
  id: number;
  sehir_adi: string;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'İlçeler',
    href: ilce.index().url,
  },
];

export default function Ilceler({ ilceler, sehirler }: { ilceler: IlceData; sehirler: Sehir[] }) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingIlce, setEditingIlce] = useState<Ilce | null>(null);
  const [filters, setFilters] = useState({
    search: '',
    sehir_id: '',
    aktif: '',
    pageSize: 10
  });

  const handleCreateSuccess = () => {
    setIsCreateDialogOpen(false);
    // Sayfayı yeniden yükleyebilir veya verileri yeniden çekebiliriz
    window.location.reload();
  };

  const handleEditSuccess = () => {
    setEditingIlce(null);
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
    if (filters.sehir_id) queryParams.append('sehir_id', filters.sehir_id);
    if (filters.aktif !== '') queryParams.append('aktif', filters.aktif);
    queryParams.append('pageSize', filters.pageSize.toString());

    router.get(ilce.index().url, Object.fromEntries(queryParams), {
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

    if (!searchParams.has('sehir_id') && filters.sehir_id) {
      searchParams.set('sehir_id', filters.sehir_id);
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
          <h1 className="text-lg font-bold">İlçeler</h1>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <button className="bg-gray-900 text-white font-bold  px-4 py-0.5 rounded hover:bg-gray-950">
                Yeni İlçe Ekle
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Yeni İlçe Ekle</DialogTitle>
              </DialogHeader>
              <IlceCreate sehirler={sehirler} onSuccess={handleCreateSuccess} />
            </DialogContent>
          </Dialog>
        </div>

        <IlceFilter sehirler={sehirler} onFilterChange={handleFilterChange} />

        <IlceTable
          ilceler={ilceler}
          sehirler={sehirler}
          onEdit={(ilceItem) => setEditingIlce(ilceItem)}
          currentPageSize={filters.pageSize}
          onPageChange={handlePageChange}
        />

        {/* Edit Dialog */}
        <Dialog open={!!editingIlce} onOpenChange={(open) => !open && setEditingIlce(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>İlçe Düzenle</DialogTitle>
            </DialogHeader>
            {editingIlce && (
              <IlceEdit
                ilce={editingIlce}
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