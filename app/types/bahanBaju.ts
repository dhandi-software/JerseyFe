export interface BahanBajuItem {
    id: number;
    uuid?: string;
    nama: string;
    deskripsi?: string;
    kuantitasKg: number;
    rasioKonversi: number;
    status: "Tersedia" | "Habis" | string;
    harga: number;
    hargaBeli: number;
    imageUrl?: string;
    buktiNotaUrl?: string;
    createdAt: string;
    updatedAt: string;
}

export interface BahanBajuHistoryItem {
    id: number;
    bahanBajuId?: number;
    bahanId?: number | string;
    namaBahan?: string;
    bahan?: { nama?: string; [key: string]: any };
    actor?: string;
    customerName?: string;
    aksi: string;
    perubahan?: string;
    deskripsi?: string;
    jumlah?: number | string;
    stokAkhir?: number | string;
    keterangan?: string;
    tanggal?: string;
    createdAt: string;
    buktiNotaUrl?: string;
}

export interface BahanBajuToast {
    title: string;
    variant: "success" | "destructive";
}

export interface BahanBajuCreateFormState {
    nama: string;
    deskripsi: string;
    kuantitasKg: string;
    rasioKonversi: string;
    status: string;
    harga: number | "";
    hargaBeli: number | "";
    image: File | null;
    imagePreview: string | null;
    buktiNota: File | null;
    buktiNotaPreview: string | null;
    buktiNotaType: string | null;
}

export interface BahanBajuEditFormState extends BahanBajuCreateFormState {
    keteranganUbah: string;
    rusakPcs: string;
    keteranganRusak: string;
    deleteImage: boolean;
    deleteBuktiNota: boolean;
}

export type BahanBajuTab = "penyubliman" | "katalog" | "riwayat";
export type BahanBajuSortColumn = "nama" | "stok" | "harga" | "tanggal" | null;
export type BahanBajuSortDirection = "asc" | "desc";

export interface BahanBajuRouteContext {
    isGudang: boolean;
    isDesain: boolean;
    basePath: string;
    portalTitle: string;
    entryBadgeLabel: string;
    actorRoleLabel: string;
    actorName: string;
}

export interface BahanActionDropdownProps {
    itemName: string;
    onView: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onAdjustStock?: () => void;
    align?: "start" | "center" | "end";
}

export interface BahanThumbnailProps {
    imageUrl?: string;
    alt: string;
    size?: "sm" | "md";
    onPreview?: (fullUrl: string) => void;
}

export interface BahanBajuSummaryMetrics {
    totalItems: number;
    availableCount: number;
    lowStockCount: number;
    outOfStockCount: number;
    totalPurchaseValue: number;
}

export interface BahanHeroBannerProps {
    onAddClick: () => void;
    compact?: boolean;
}

export interface BahanStatsGridProps {
    metrics: BahanBajuSummaryMetrics;
    compact?: boolean;
}

export type BahanStatus = "Tersedia" | "Menipis" | "Habis";

export interface StatusOptionConfig {
    value: BahanStatus;
    label: string;
    sublabel: string;
    description: string;
    dotColor: string;
    badgeBg: string;
    badgeText: string;
}

export interface BahanStatusSelectProps {
    value: string;
    onChange: (value: string) => void;
    id?: string;
    disabled?: boolean;
    className?: string;
}

export interface BahanBajuActorUser {
    role?: string;
    username?: string;
    staff?: { nama?: string };
}

export interface BahanBajuCreateValidationErrors {
    nama?: string;
    harga?: string;
    hargaBeli?: string;
    buktiNota?: string;
}

export interface BahanBajuPaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    startItem: number;
    endItem: number;
    pages: Array<number | "ellipsis">;
    hasPrev: boolean;
    hasNext: boolean;
    itemLabel?: string;
    onPageChange: (page: number) => void;
    onPrev: () => void;
    onNext: () => void;
}



