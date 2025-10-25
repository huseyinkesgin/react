import AppLayout from '@/layouts/app-layout';
import sehir from '@/routes/sehir';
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
import SehirCreate from './SehirCreate';
import SehirEdit from './SehirEdit';
import SehirFilter from './SehirFilter';
import SehirTable from './SehirTable';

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
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
  };
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Şehirler',
    href: sehir.index().url,
  },
];

export default function Sehirler({ sehirler }: { sehirler: SehirData }) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingSehir, setEditingSehir] = useState<Sehir | null>(null);
  const [filters, setFilters] = useState({
    search: '',
    bolge: '',
    buyuksehir: '',
    aktif: '',
    pageSize: 10
  });

  const handleCreateSuccess = () => {
    setIsCreateDialogOpen(false);
    // Sayfayı yeniden yükleyebilir veya verileri yeniden çekebiliriz
    window.location.reload();
  };

  const handleEditSuccess = () => {
    setEditingSehir(null);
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
    if (filters.bolge) queryParams.append('bolge', filters.bolge);
    if (filters.buyuksehir !== '') queryParams.append('buyuksehir', filters.buyuksehir);
    if (filters.aktif !== '') queryParams.append('aktif', filters.aktif);
    queryParams.append('pageSize', filters.pageSize.toString());

    router.get(sehir.index().url, Object.fromEntries(queryParams), {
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

    if (!searchParams.has('bolge') && filters.bolge) {
      searchParams.set('bolge', filters.bolge);
    }

    if (!searchParams.has('buyuksehir') && filters.buyuksehir !== '') {
      searchParams.set('buyuksehir', filters.buyuksehir);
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
          <h1 className="text-lg font-bold">Şehirler</h1>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <button className="bg-gray-900 text-white font-bold  px-4 py-0.5 rounded hover:bg-gray-950">
                Yeni Şehir Ekle
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Yeni Şehir Ekle</DialogTitle>
              </DialogHeader>
              <SehirCreate onSuccess={handleCreateSuccess} />
            </DialogContent>
          </Dialog>
        </div>

        <SehirFilter onFilterChange={handleFilterChange} />

        <SehirTable
          sehirler={sehirler}
          onEdit={(sehir) => setEditingSehir(sehir)}
          currentPageSize={filters.pageSize}
          onPageChange={handlePageChange}
        />

        {/* Edit Dialog */}
        <Dialog open={!!editingSehir} onOpenChange={(open) => !open && setEditingSehir(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Şehir Düzenle</DialogTitle>
            </DialogHeader>
            {editingSehir && (
              <SehirEdit
                sehir={editingSehir}
                onSuccess={handleEditSuccess}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}