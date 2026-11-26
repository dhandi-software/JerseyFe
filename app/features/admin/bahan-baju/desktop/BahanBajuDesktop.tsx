import { Button } from "~/components/ui/button";
import {
    Plus,
    History,
    Package,
    Loader2,
    ChevronsUpDown,
    X,
    AlertCircle,
    Search,
    ShoppingBag,
    User,
} from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { UPLOADS_URL } from "~/api/client";
import { DeleteConfirmationModal } from "~/components/ui/delete-confirmation-modal";
import { cn } from "~/lib/utils";
import { useBahanBaju } from "~/hooks/useBahanBaju";
import { BahanActionDropdown } from "../components/BahanActionDropdown";
import { BahanThumbnail } from "../components/BahanThumbnail";
import { BahanBajuPagination } from "../components/BahanBajuPagination";
import { BahanHeroBanner } from "../components/BahanHeroBanner";
import { BahanStatsGrid } from "../components/BahanStatsGrid";

export function BahanBajuDesktop() {
    const {
        basePath,
        actorName,
        actorRoleLabel,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        summaryMetrics,
        bahanPagination,
        historyPagination,
        loading,
        error,
        retryFetch,
        toast,
        setToast,
        isDeleteModalOpen,
        setIsDeleteModalOpen,
        bahanToDelete,
        handleDeleteClick,
        confirmDelete,
        previewImage,
        setPreviewImage,
        toggleSort,
        navigate,
    } = useBahanBaju();

    const searchPlaceholder =
        activeTab === "riwayat"
            ? "Cari riwayat stok..."
            : "Cari bahan baku...";

    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] font-geist p-6 lg:p-8 relative">
            {toast && (
                <Toast
                    title={toast.title}
                    variant={toast.variant}
                    onClose={() => setToast(null)}
                />
            )}

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Hapus Bahan"
                description="Apakah Anda yakin ingin menghapus bahan ini? Seluruh riwayat stok terkait juga akan dihapus permanen."
                itemName={bahanToDelete?.nama}
            />

            <div className="w-full space-y-6">
                {/* Page Header */}
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
                            <Package className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl lg:text-[26px] font-extrabold text-slate-900 tracking-tight leading-tight">
                                Management Bahan Baku
                            </h1>
                            <p className="text-sm text-slate-500 mt-0.5">
                                Kelola stok bahan baku dengan mudah dan efisien.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2 shadow-xs">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 font-bold text-sm">
                            <User className="h-4 w-4" />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-bold text-slate-900">
                                {actorName}
                            </p>
                            <p className="text-xs text-slate-500">
                                {actorRoleLabel}
                            </p>
                        </div>
                    </div>
                </header>

                {/* Hero Banner */}
                <BahanHeroBanner
                    onAddClick={() => navigate(`${basePath}/create`)}
                />

                {/* Real Summary Metrics */}
                <BahanStatsGrid metrics={summaryMetrics} />

                {/* Main Content Card */}
                {loading ? (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
                        <p className="text-xs font-bold text-slate-500">
                            Memuat data bahan baku...
                        </p>
                    </div>
                ) : error ? (
                    <div className="bg-white rounded-2xl border border-red-100 p-10 text-center flex flex-col items-center gap-3 shadow-sm">
                        <AlertCircle className="w-10 h-10 text-red-500" />
                        <p className="text-sm font-semibold text-slate-800">
                            {error}
                        </p>
                        <Button
                            onClick={retryFetch}
                            className="mt-1 h-10 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold"
                        >
                            Coba Lagi
                        </Button>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden w-full">
                        {/* Unified Pill Tabs + Search + Add Toolbar */}
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
                            <div
                                role="tablist"
                                aria-label="Kategori manajemen bahan"
                                className="flex flex-wrap items-center gap-2"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTab === "penyubliman"}
                                    onClick={() => setActiveTab("penyubliman")}
                                    className={cn(
                                        "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
                                        activeTab === "penyubliman"
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                                    )}
                                >
                                    <Package className="h-4 w-4" />
                                    <span>Tahap Penyubliman</span>
                                </button>

                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTab === "katalog"}
                                    onClick={() => setActiveTab("katalog")}
                                    className={cn(
                                        "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
                                        activeTab === "katalog"
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                                    )}
                                >
                                    <ShoppingBag className="h-4 w-4" />
                                    <span>Informasi Penjualan (Katalog)</span>
                                </button>

                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTab === "riwayat"}
                                    onClick={() => setActiveTab("riwayat")}
                                    className={cn(
                                        "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
                                        activeTab === "riwayat"
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                                    )}
                                >
                                    <History className="h-4 w-4" />
                                    <span>Riwayat Stok</span>
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <div className="relative flex-1 sm:w-64 sm:flex-none">
                                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="search"
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                        placeholder={searchPlaceholder}
                                        aria-label={searchPlaceholder}
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    />
                                </div>

                                <Button
                                    type="button"
                                    onClick={() =>
                                        navigate(`${basePath}/create`)
                                    }
                                    className="h-10 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                                >
                                    <Plus className="mr-1.5 h-4 w-4" />
                                    Tambah Bahan
                                </Button>
                            </div>
                        </div>

                        {/* TAB 1: TAHAP PENYUBLIMAN */}
                        {activeTab === "penyubliman" && (
                            <>
                                <div className="overflow-x-auto w-full">
                                    <table className="w-full text-left border-collapse table-fixed min-w-[900px]">
                                        <thead>
                                            <tr className="border-b border-slate-100 bg-slate-50/60">
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[136px]">
                                                    Gambar
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[240px]">
                                                    Nama Bahan
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 text-center w-[170px]">
                                                    Status Ketersediaan
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[160px]">
                                                    Harga Beli
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[140px]">
                                                    Bukti Nota
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 text-center w-[96px]">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {bahanPagination.paginatedItems
                                                .length > 0 ? (
                                                bahanPagination.paginatedItems.map(
                                                    (item) => (
                                                        <tr
                                                            key={`penyubliman-${item.id}`}
                                                            className="hover:bg-slate-50/60 transition-colors"
                                                        >
                                                            <td className="px-6 py-4 align-middle">
                                                                <BahanThumbnail
                                                                    imageUrl={
                                                                        item.imageUrl
                                                                    }
                                                                    alt={
                                                                        item.nama
                                                                    }
                                                                    onPreview={
                                                                        setPreviewImage
                                                                    }
                                                                />
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                <div
                                                                    className="font-bold text-slate-900 text-sm truncate"
                                                                    title={
                                                                        item.nama
                                                                    }
                                                                >
                                                                    {item.nama}
                                                                </div>
                                                                {item.uuid && (
                                                                    <div
                                                                        className="text-[11px] font-mono text-slate-400 mt-0.5 truncate"
                                                                        title={
                                                                            item.uuid
                                                                        }
                                                                    >
                                                                        UID:{" "}
                                                                        {item.uuid.slice(
                                                                            0,
                                                                            8,
                                                                        )}
                                                                        ...
                                                                    </div>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-4 align-middle text-center">
                                                                <span
                                                                    className={cn(
                                                                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border",
                                                                        item.status ===
                                                                            "Tersedia" ||
                                                                            !item.status
                                                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                                            : item.status ===
                                                                                    "Menipis" ||
                                                                                item.status ===
                                                                                    "Tipis"
                                                                              ? "bg-amber-50 text-amber-700 border-amber-200"
                                                                              : "bg-red-50 text-red-700 border-red-200",
                                                                    )}
                                                                >
                                                                    <span
                                                                        aria-hidden="true"
                                                                        className={cn(
                                                                            "h-1.5 w-1.5 rounded-full",
                                                                            item.status ===
                                                                                "Tersedia" ||
                                                                                !item.status
                                                                                ? "bg-emerald-500"
                                                                                : item.status ===
                                                                                        "Menipis" ||
                                                                                    item.status ===
                                                                                        "Tipis"
                                                                                  ? "bg-amber-500"
                                                                                  : "bg-red-500",
                                                                        )}
                                                                    />
                                                                    {item.status ||
                                                                        "Tersedia"}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                <div className="font-extrabold text-orange-600 text-sm">
                                                                    <span className="text-[11px] font-semibold opacity-75 mr-1">
                                                                        Rp
                                                                    </span>
                                                                    {new Intl.NumberFormat(
                                                                        "id-ID",
                                                                    ).format(
                                                                        item.hargaBeli ||
                                                                            0,
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                {item.buktiNotaUrl ? (
                                                                    <a
                                                                        href={
                                                                            UPLOADS_URL +
                                                                            item.buktiNotaUrl
                                                                        }
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="text-xs font-bold text-blue-600 hover:text-blue-700 underline"
                                                                    >
                                                                        Lihat
                                                                        Nota
                                                                    </a>
                                                                ) : (
                                                                    <span className="text-xs text-slate-400 italic">
                                                                        Tidak
                                                                        ada nota
                                                                    </span>
                                                                )}
                                                            </td>
                                                            <td className="px-6 py-4 align-middle text-center">
                                                                <div className="inline-flex justify-center">
                                                                    <BahanActionDropdown
                                                                        itemName={
                                                                            item.nama
                                                                        }
                                                                        onView={() =>
                                                                            navigate(
                                                                                `${basePath}/detail/${item.uuid || item.id}`,
                                                                            )
                                                                        }
                                                                        onEdit={() =>
                                                                            navigate(
                                                                                `${basePath}/edit/${item.uuid || item.id}`,
                                                                            )
                                                                        }
                                                                        onDelete={() =>
                                                                            handleDeleteClick(
                                                                                item.id,
                                                                                item.nama,
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan={6}
                                                        className="px-6 py-20 text-center"
                                                    >
                                                        <div className="flex flex-col items-center justify-center text-slate-500 space-y-2">
                                                            <Package className="w-10 h-10 text-slate-300" />
                                                            <p className="text-sm font-semibold text-slate-700">
                                                                {searchQuery
                                                                    ? "Bahan tidak ditemukan"
                                                                    : "Belum ada data bahan baku"}
                                                            </p>
                                                            <p className="text-xs text-slate-400">
                                                                {searchQuery
                                                                    ? "Coba ubah kata kunci pencarian Anda."
                                                                    : "Klik tombol Tambah Bahan untuk mencatat stok pertama."}
                                                            </p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <BahanBajuPagination
                                    currentPage={bahanPagination.currentPage}
                                    totalPages={bahanPagination.totalPages}
                                    totalItems={bahanPagination.totalItems}
                                    startItem={bahanPagination.startItem}
                                    endItem={bahanPagination.endItem}
                                    pages={bahanPagination.pages}
                                    hasPrev={bahanPagination.hasPrev}
                                    hasNext={bahanPagination.hasNext}
                                    itemLabel="bahan"
                                    onPageChange={bahanPagination.goToPage}
                                    onPrev={bahanPagination.prevPage}
                                    onNext={bahanPagination.nextPage}
                                />
                            </>
                        )}

                        {/* TAB 2: KATALOG PENJUALAN */}
                        {activeTab === "katalog" && (
                            <>
                                <div className="overflow-x-auto w-full">
                                    <table className="w-full text-left border-collapse table-fixed min-w-[960px]">
                                        <thead>
                                            <tr className="border-b border-slate-100 bg-slate-50/60">
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[136px]">
                                                    Gambar
                                                </th>
                                                <th
                                                    className="px-6 py-4 text-[13px] font-semibold text-slate-500 cursor-pointer hover:bg-slate-100/70 transition-colors w-[210px]"
                                                    onClick={() =>
                                                        toggleSort("nama")
                                                    }
                                                >
                                                    <div className="flex items-center gap-2">
                                                        Nama Bahan
                                                        <ChevronsUpDown className="w-3.5 h-3.5 opacity-60" />
                                                    </div>
                                                </th>
                                                <th
                                                    className="px-6 py-4 text-[13px] font-semibold text-slate-500 cursor-pointer hover:bg-slate-100/70 transition-colors w-[140px]"
                                                    onClick={() =>
                                                        toggleSort("harga")
                                                    }
                                                >
                                                    <div className="flex items-center gap-2">
                                                        Harga
                                                        <ChevronsUpDown className="w-3.5 h-3.5 opacity-60" />
                                                    </div>
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Deskripsi
                                                </th>
                                                <th
                                                    className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[155px] cursor-pointer hover:bg-slate-100/70 transition-colors text-center"
                                                    onClick={() =>
                                                        toggleSort("stok")
                                                    }
                                                >
                                                    <div className="flex items-center justify-center gap-2">
                                                        Status Bahan
                                                        <ChevronsUpDown className="w-3.5 h-3.5 opacity-60" />
                                                    </div>
                                                </th>
                                                <th
                                                    className="px-6 py-4 text-[13px] font-semibold text-slate-500 w-[120px] cursor-pointer hover:bg-slate-100/70 transition-colors"
                                                    onClick={() =>
                                                        toggleSort("tanggal")
                                                    }
                                                >
                                                    <div className="flex items-center gap-2">
                                                        Tanggal
                                                        <ChevronsUpDown className="w-3.5 h-3.5 opacity-60" />
                                                    </div>
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 text-center w-[96px]">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {bahanPagination.paginatedItems
                                                .length > 0 ? (
                                                bahanPagination.paginatedItems.map(
                                                    (item) => (
                                                        <tr
                                                            key={item.id}
                                                            className="hover:bg-slate-50/60 transition-colors"
                                                        >
                                                            <td className="px-6 py-4 align-middle">
                                                                <BahanThumbnail
                                                                    imageUrl={
                                                                        item.imageUrl
                                                                    }
                                                                    alt={
                                                                        item.nama
                                                                    }
                                                                    onPreview={
                                                                        setPreviewImage
                                                                    }
                                                                />
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                <div
                                                                    className="font-bold text-slate-900 text-sm truncate"
                                                                    title={
                                                                        item.nama
                                                                    }
                                                                >
                                                                    {item.nama}
                                                                </div>
                                                                {item.uuid && (
                                                                    <div
                                                                        className="text-[11px] font-mono text-slate-400 mt-0.5 truncate"
                                                                        title={
                                                                            item.uuid
                                                                        }
                                                                    >
                                                                        UID:{" "}
                                                                        {item.uuid.slice(
                                                                            0,
                                                                            8,
                                                                        )}
                                                                        ...
                                                                    </div>
                                                                )}
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                <div className="font-extrabold text-blue-600 text-sm">
                                                                    <span className="text-[11px] font-semibold opacity-75 mr-1">
                                                                        Rp
                                                                    </span>
                                                                    {new Intl.NumberFormat(
                                                                        "id-ID",
                                                                    ).format(
                                                                        item.harga ||
                                                                            0,
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                <div className="text-[13px] text-slate-500 leading-relaxed line-clamp-2 italic">
                                                                    {item.deskripsi ||
                                                                        "-"}
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-4 align-middle text-center">
                                                                <span
                                                                    className={cn(
                                                                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border",
                                                                        item.status ===
                                                                            "Tersedia" ||
                                                                            !item.status
                                                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                                            : item.status ===
                                                                                    "Menipis" ||
                                                                                item.status ===
                                                                                    "Tipis"
                                                                              ? "bg-amber-50 text-amber-700 border-amber-200"
                                                                              : "bg-red-50 text-red-700 border-red-200",
                                                                    )}
                                                                >
                                                                    <span
                                                                        aria-hidden="true"
                                                                        className={cn(
                                                                            "h-1.5 w-1.5 rounded-full",
                                                                            item.status ===
                                                                                "Tersedia" ||
                                                                                !item.status
                                                                                ? "bg-emerald-500"
                                                                                : item.status ===
                                                                                        "Menipis" ||
                                                                                    item.status ===
                                                                                        "Tipis"
                                                                                  ? "bg-amber-500"
                                                                                  : "bg-red-500",
                                                                        )}
                                                                    />
                                                                    {item.status ||
                                                                        "Tersedia"}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 align-middle">
                                                                <div className="text-[13px] text-slate-500">
                                                                    {new Date(
                                                                        item.createdAt,
                                                                    ).toLocaleDateString(
                                                                        "id-ID",
                                                                        {
                                                                            day: "numeric",
                                                                            month: "numeric",
                                                                            year: "numeric",
                                                                        },
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 align-middle text-center">
                                                                <div className="inline-flex justify-center">
                                                                    <BahanActionDropdown
                                                                        itemName={
                                                                            item.nama
                                                                        }
                                                                        onView={() =>
                                                                            navigate(
                                                                                `${basePath}/detail/${item.uuid || item.id}`,
                                                                            )
                                                                        }
                                                                        onEdit={() =>
                                                                            navigate(
                                                                                `${basePath}/edit/${item.uuid || item.id}`,
                                                                            )
                                                                        }
                                                                        onDelete={() =>
                                                                            handleDeleteClick(
                                                                                item.id,
                                                                                item.nama,
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan={7}
                                                        className="px-6 py-20 text-center"
                                                    >
                                                        <div className="flex flex-col items-center justify-center text-slate-500 space-y-2">
                                                            <Package className="w-10 h-10 text-slate-300" />
                                                            <p className="text-sm font-semibold text-slate-700">
                                                                {searchQuery
                                                                    ? "Bahan tidak ditemukan"
                                                                    : "Belum ada data bahan katalog"}
                                                            </p>
                                                            <p className="text-xs text-slate-400">
                                                                {searchQuery
                                                                    ? "Coba ubah kata kunci pencarian Anda."
                                                                    : "Tambahkan bahan agar tampil di katalog penjualan."}
                                                            </p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <BahanBajuPagination
                                    currentPage={bahanPagination.currentPage}
                                    totalPages={bahanPagination.totalPages}
                                    totalItems={bahanPagination.totalItems}
                                    startItem={bahanPagination.startItem}
                                    endItem={bahanPagination.endItem}
                                    pages={bahanPagination.pages}
                                    hasPrev={bahanPagination.hasPrev}
                                    hasNext={bahanPagination.hasNext}
                                    itemLabel="bahan"
                                    onPageChange={bahanPagination.goToPage}
                                    onPrev={bahanPagination.prevPage}
                                    onNext={bahanPagination.nextPage}
                                />
                            </>
                        )}

                        {/* TAB 3: RIWAYAT STOK */}
                        {activeTab === "riwayat" && (
                            <>
                                <div className="overflow-x-auto w-full">
                                    <table className="w-full text-left border-collapse min-w-[800px]">
                                        <thead className="bg-slate-50/60 border-b border-slate-100">
                                            <tr>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Waktu
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Bahan
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Aksi
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Aktor
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Nama Pengguna
                                                </th>
                                                <th className="px-6 py-4 text-[13px] font-semibold text-slate-500">
                                                    Keterangan
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {historyPagination.paginatedItems
                                                .length > 0 ? (
                                                historyPagination.paginatedItems.map(
                                                    (hist) => (
                                                        <tr
                                                            key={hist.id}
                                                            className="hover:bg-slate-50/60 transition-colors"
                                                        >
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <div className="text-xs font-semibold text-slate-600">
                                                                    {new Date(
                                                                        hist.createdAt,
                                                                    ).toLocaleString(
                                                                        "id-ID",
                                                                        {
                                                                            dateStyle:
                                                                                "medium",
                                                                            timeStyle:
                                                                                "short",
                                                                        },
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="font-bold text-slate-900 text-sm">
                                                                    {hist.namaBahan ||
                                                                        hist
                                                                            .bahan
                                                                            ?.nama ||
                                                                        "Bahan Terhapus"}
                                                                </div>
                                                                <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                                                                    ID Ref: #
                                                                    {hist.bahanId ||
                                                                        "Deleted"}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span
                                                                    className={cn(
                                                                        "inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border",
                                                                        hist.aksi ===
                                                                            "TAMBAH"
                                                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                                            : hist.aksi ===
                                                                                "KURANG"
                                                                              ? "bg-orange-50 text-orange-700 border-orange-200"
                                                                              : hist.aksi ===
                                                                                  "RUSAK"
                                                                                ? "bg-red-50 text-red-700 border-red-200"
                                                                                : hist.aksi ===
                                                                                    "BUAT"
                                                                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                                                                  : hist.aksi ===
                                                                                      "HAPUS"
                                                                                    ? "bg-red-50 text-red-700 border-red-200"
                                                                                    : "bg-slate-100 text-slate-600 border-slate-200",
                                                                    )}
                                                                >
                                                                    {hist.aksi}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="text-sm font-semibold text-slate-700">
                                                                    {hist.actor ||
                                                                        "System"}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="text-sm font-semibold text-slate-700">
                                                                    {hist.customerName ||
                                                                        hist.actor ||
                                                                        "Tim Internal"}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="max-w-[360px] text-xs font-medium text-slate-600 italic leading-relaxed whitespace-pre-wrap break-words">
                                                                    {hist.keterangan ||
                                                                        "-"}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan={6}
                                                        className="px-6 py-20 text-center"
                                                    >
                                                        <div className="flex flex-col items-center justify-center text-slate-500 space-y-2">
                                                            <History className="w-12 h-12 text-slate-300" />
                                                            <p className="text-sm font-semibold text-slate-700">
                                                                {searchQuery
                                                                    ? "Riwayat tidak ditemukan"
                                                                    : "Belum ada riwayat aktivitas stok"}
                                                            </p>
                                                            <p className="text-xs text-slate-400">
                                                                {searchQuery
                                                                    ? "Coba ubah kata kunci pencarian Anda."
                                                                    : "Perubahan stok bahan akan tercatat otomatis di sini."}
                                                            </p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <BahanBajuPagination
                                    currentPage={historyPagination.currentPage}
                                    totalPages={historyPagination.totalPages}
                                    totalItems={historyPagination.totalItems}
                                    startItem={historyPagination.startItem}
                                    endItem={historyPagination.endItem}
                                    pages={historyPagination.pages}
                                    hasPrev={historyPagination.hasPrev}
                                    hasNext={historyPagination.hasNext}
                                    itemLabel="riwayat"
                                    onPageChange={historyPagination.goToPage}
                                    onPrev={historyPagination.prevPage}
                                    onNext={historyPagination.nextPage}
                                />
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Image Preview Lightbox */}
            {previewImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pratinjau gambar bahan"
                    className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-8"
                    onClick={() => setPreviewImage(null)}
                >
                    <button
                        type="button"
                        aria-label="Tutup pratinjau gambar"
                        onClick={() => setPreviewImage(null)}
                        className="absolute top-6 right-6 p-3 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <X className="w-7 h-7" />
                    </button>
                    <div
                        className="relative max-w-full max-h-full flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={previewImage}
                            alt="Pratinjau penuh bahan"
                            className="rounded-xl shadow-2xl border-4 border-white/20 object-contain max-w-[90vw] max-h-[90vh]"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
