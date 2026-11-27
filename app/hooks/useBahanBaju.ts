import { useState, useEffect, useMemo, useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import { adminApi } from "~/api/admin";
import { UPLOADS_URL } from "~/api/client";
import { useAuth } from "~/hooks/useAuth";
import { usePagination } from "~/hooks/usePagination";
import type {
    BahanBajuItem,
    BahanBajuHistoryItem,
    BahanBajuToast,
    BahanBajuTab,
    BahanBajuSortColumn,
    BahanBajuSortDirection,
    BahanBajuRouteContext,
    BahanBajuSummaryMetrics,
    BahanBajuActorUser,
} from "~/types/bahanBaju";

const BAHAN_PAGE_SIZE = 10;

export function resolveBahanAssetUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${UPLOADS_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function resolveBahanRouteContext(
    pathname: string,
    user?: BahanBajuActorUser | null,
): BahanBajuRouteContext {
    const isGudang = pathname.startsWith("/gudang");
    const isDesain = pathname.startsWith("/desain");
    const role = String(user?.role || "").toLowerCase();

    let actorRoleLabel = "Admin";
    if (isDesain || role === "desain") {
        actorRoleLabel = "Tim Desain";
    } else if (isGudang || role === "gudang") {
        actorRoleLabel = "Gudang";
    }

    const actorName =
        user?.staff?.nama || user?.username || actorRoleLabel;

    if (isGudang) {
        return {
            isGudang: true,
            isDesain: false,
            basePath: "/gudang",
            portalTitle: "Management Gudang",
            entryBadgeLabel: "Warehouse / New Entry",
            actorRoleLabel,
            actorName,
        };
    }

    if (isDesain) {
        return {
            isGudang: false,
            isDesain: true,
            basePath: "/desain/bahan-baju",
            portalTitle: "Management Tim Desain",
            entryBadgeLabel: "Design Team / New Entry",
            actorRoleLabel,
            actorName,
        };
    }

    return {
        isGudang: false,
        isDesain: false,
        basePath: "/admin/bahan-baju",
        portalTitle: "Management Admin",
        entryBadgeLabel: "Administration / New Entry",
        actorRoleLabel,
        actorName,
    };
}

export function useBahanBaju() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const { basePath, portalTitle, actorRoleLabel, actorName } =
        resolveBahanRouteContext(location.pathname, user);

    const [activeTab, setActiveTab] = useState<BahanBajuTab>("penyubliman");
    const [searchQuery, setSearchQuery] = useState("");
    const [bahanList, setBahanList] = useState<BahanBajuItem[]>([]);
    const [historyList, setHistoryList] = useState<BahanBajuHistoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [toast, setToast] = useState<BahanBajuToast | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [bahanToDelete, setBahanToDelete] = useState<{
        id: number;
        nama: string;
    } | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const [sortColumn, setSortColumn] = useState<BahanBajuSortColumn>(null);
    const [sortDirection, setSortDirection] =
        useState<BahanBajuSortDirection>("asc");

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [bahanResult, historyResult] = await Promise.allSettled([
                adminApi.getBahanBaju(),
                adminApi.getBahanBajuHistory(),
            ]);

            if (bahanResult.status === "fulfilled" && bahanResult.value?.status === "success") {
                setBahanList(bahanResult.value.data);
            } else {
                setError("Gagal memuat data bahan baju. Periksa koneksi lalu coba lagi.");
            }

            if (historyResult.status === "fulfilled" && historyResult.value?.status === "success") {
                setHistoryList(historyResult.value.data);
            }
        } catch (err) {
            console.error("Error fetching data:", err);
            setError("Gagal memuat data bahan baju. Periksa koneksi lalu coba lagi.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        if (!previewImage) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setPreviewImage(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [previewImage]);

    const handleDeleteClick = (id: number, nama: string) => {
        setBahanToDelete({ id, nama });
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!bahanToDelete) return;
        try {
            await adminApi.deleteBahanBaju(bahanToDelete.id, actorRoleLabel);
            setToast({ title: "Bahan berhasil dihapus", variant: "success" });
            fetchData();
        } catch (error) {
            console.error(error);
            setToast({
                title: "Gagal menghapus data",
                variant: "destructive",
            });
        } finally {
            setIsDeleteModalOpen(false);
            setBahanToDelete(null);
        }
    };

    const sortedBahanList = useMemo(() => {
        return [...bahanList].sort((a, b) => {
            if (!sortColumn) return 0;

            let valA: string | number;
            let valB: string | number;
            if (sortColumn === "nama") {
                valA = a.nama.toLowerCase();
                valB = b.nama.toLowerCase();
            } else if (sortColumn === "stok") {
                const rank = (s?: string) =>
                    s === "Tersedia"
                        ? 3
                        : s === "Menipis" || s === "Tipis"
                          ? 2
                          : 1;
                valA = rank(a.status);
                valB = rank(b.status);
            } else if (sortColumn === "harga") {
                valA = a.harga || 0;
                valB = b.harga || 0;
            } else if (sortColumn === "tanggal") {
                valA = new Date(a.createdAt).getTime();
                valB = new Date(b.createdAt).getTime();
            } else {
                return 0;
            }

            if (valA < valB) return sortDirection === "asc" ? -1 : 1;
            if (valA > valB) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [bahanList, sortColumn, sortDirection]);

    const summaryMetrics = useMemo<BahanBajuSummaryMetrics>(() => {
        const availableCount = bahanList.filter(
            (item) => !item.status || item.status === "Tersedia",
        ).length;
        const lowStockCount = bahanList.filter(
            (item) => item.status === "Menipis" || item.status === "Tipis",
        ).length;
        const outOfStockCount = bahanList.filter(
            (item) => item.status === "Habis",
        ).length;
        const totalPurchaseValue = bahanList.reduce(
            (sum, item) => sum + (Number(item.hargaBeli) || 0),
            0,
        );

        return {
            totalItems: bahanList.length,
            availableCount,
            lowStockCount,
            outOfStockCount,
            totalPurchaseValue,
        };
    }, [bahanList]);

    const filteredBahanList = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return sortedBahanList;
        return sortedBahanList.filter(
            (item) =>
                item.nama.toLowerCase().includes(q) ||
                (item.deskripsi || "").toLowerCase().includes(q) ||
                (item.uuid || "").toLowerCase().includes(q) ||
                (item.status || "").toLowerCase().includes(q),
        );
    }, [sortedBahanList, searchQuery]);

    const filteredHistoryList = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return historyList;
        return historyList.filter(
            (hist) =>
                (hist.namaBahan || hist.bahan?.nama || "")
                    .toLowerCase()
                    .includes(q) ||
                (hist.aksi || "").toLowerCase().includes(q) ||
                (hist.actor || "").toLowerCase().includes(q) ||
                (hist.keterangan || "").toLowerCase().includes(q),
        );
    }, [historyList, searchQuery]);

    const bahanPagination = usePagination(filteredBahanList, BAHAN_PAGE_SIZE);
    const historyPagination = usePagination(
        filteredHistoryList,
        BAHAN_PAGE_SIZE,
    );

    useEffect(() => {
        bahanPagination.resetPage();
        historyPagination.resetPage();
    }, [searchQuery, activeTab]);

    const toggleSort = (col: "nama" | "stok" | "harga" | "tanggal") => {
        if (sortColumn === col) {
            setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortColumn(col);
            setSortDirection("asc");
        }
        bahanPagination.resetPage();
    };

    return {
        basePath,
        portalTitle,
        actorName,
        actorRoleLabel,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        bahanList,
        historyList,
        sortedBahanList,
        summaryMetrics,
        bahanPagination,
        historyPagination,
        loading,
        error,
        retryFetch: fetchData,
        toast,
        setToast,
        isDeleteModalOpen,
        setIsDeleteModalOpen,
        bahanToDelete,
        handleDeleteClick,
        confirmDelete,
        previewImage,
        setPreviewImage,
        sortColumn,
        sortDirection,
        toggleSort,
        navigate,
    };
}
