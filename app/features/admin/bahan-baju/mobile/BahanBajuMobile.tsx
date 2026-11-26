import { Button } from "~/components/ui/button";
import {
    History,
    Package,
    Loader2,
    Info,
    AlertCircle,
    X,
    Search,
    ShoppingBag,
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

export function BahanBajuMobile() {
    const {
        basePath,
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
        navigate,
    } = useBahanBaju();

    const searchPlaceholder =
        activeTab === "riwayat"
            ? "Cari riwayat stok..."
            : "Cari bahan baku...";

    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] font-geist pb-24 relative">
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
                description="Hapus bahan ini dan seluruh riwayat stoknya?"
                itemName={bahanToDelete?.nama}
            />

            <div className="bg-white px-4 py-4 border-b border-slate-100 sticky top-0 z-40 shadow-xs">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                        <Package className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                        <h1 className="text-lg font-extrabold text-slate-900 leading-tight truncate">
                            Management Bahan Baku
                        </h1>
                        <p className="text-xs text-slate-500 truncate">
                            Kelola stok bahan baku dengan mudah
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-4">
                <BahanHeroBanner
                    compact
                    onAddClick={() => navigate(`${basePath}/create`)}
                />

                <BahanStatsGrid compact metrics={summaryMetrics} />

                {/* Pill Tabs + Search */}
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs space-y-3">
                    <div className="flex gap-1.5 overflow-x-auto hide-scrollbar">
                        <button
                            type="button"
                            onClick={() => setActiveTab("penyubliman")}
                            className={cn(
                                "flex-none inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl text-xs font-semibold transition-colors",
                                activeTab === "penyubliman"
                                    ? "bg-blue-600 text-white shadow-xs"
                                    : "bg-slate-50 text-slate-600",
                            )}
                        >
                            <Package className="w-3.5 h-3.5" />
                            Penyubliman
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("katalog")}
                            className={cn(
                                "flex-none inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl text-xs font-semibold transition-colors",
                                activeTab === "katalog"
                                    ? "bg-blue-600 text-white shadow-xs"
                                    : "bg-slate-50 text-slate-600",
                            )}
                        >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Katalog
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("riwayat")}
                            className={cn(
                                "flex-none inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl text-xs font-semibold transition-colors",
                                activeTab === "riwayat"
                                    ? "bg-blue-600 text-white shadow-xs"
                                    : "bg-slate-50 text-slate-600",
                            )}
                        >
                            <History className="w-3.5 h-3.5" />
                            Riwayat
                        </button>
                    </div>

                    <div className="relative w-full">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={searchPlaceholder}
                            aria-label={searchPlaceholder}
                            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                        <p className="text-xs font-bold text-slate-500">
                            Memuat data bahan baku...
                        </p>
                    </div>
                ) : error ? (
                    <div className="bg-white p-6 rounded-2xl border border-red-100 text-center flex flex-col items-center gap-3 shadow-sm">
                        <AlertCircle className="w-9 h-9 text-red-500" />
                        <p className="text-xs font-semibold text-slate-700">
                            {error}
                        </p>
                        <Button
                            onClick={retryFetch}
                            className="h-11 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
                        >
                            Coba Lagi
                        </Button>
                    </div>
                ) : (
                    <>
                        {activeTab === "penyubliman" && (
                            <div className="space-y-3 w-full">
                                {bahanPagination.paginatedItems.length > 0 ? (
                                    bahanPagination.paginatedItems.map(
                                        (item) => (
                                            <div
                                                key={`penyubliman-${item.id}`}
                                                className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-3"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <BahanThumbnail
                                                        imageUrl={item.imageUrl}
                                                        alt={item.nama}
                                                        size="sm"
                                                        onPreview={
                                                            setPreviewImage
                                                        }
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <div className="min-w-0">
                                                                <h3 className="text-sm font-bold text-slate-900 truncate">
                                                                    {item.nama}
                                                                </h3>
                                                                <span
                                                                    className={cn(
                                                                        "mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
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
                                                                    {item.status ||
                                                                        "Tersedia"}
                                                                </span>
                                                            </div>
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
                                                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2 italic">
                                                            {item.deskripsi ||
                                                                "Tidak ada deskripsi"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                                                    <div className="text-xs font-extrabold text-orange-600">
                                                        <span className="text-[11px] font-medium text-slate-500 mr-1.5">
                                                            Harga Beli:
                                                        </span>
                                                        Rp{" "}
                                                        {new Intl.NumberFormat(
                                                            "id-ID",
                                                        ).format(
                                                            item.hargaBeli || 0,
                                                        )}
                                                    </div>
                                                    {item.buktiNotaUrl ? (
                                                        <a
                                                            href={
                                                                UPLOADS_URL +
                                                                item.buktiNotaUrl
                                                            }
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-xs font-bold text-blue-600 underline"
                                                        >
                                                            Lihat Nota
                                                        </a>
                                                    ) : (
                                                        <span className="text-[11px] text-slate-400 italic">
                                                            Tidak ada nota
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        ),
                                    )
                                ) : (
                                    <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center shadow-xs">
                                        <Package className="w-10 h-10 text-slate-300 mb-2" />
                                        <p className="text-xs font-bold text-slate-700">
                                            {searchQuery
                                                ? "Bahan tidak ditemukan"
                                                : "Belum ada bahan baku"}
                                        </p>
                                        <p className="text-[11px] text-slate-400 mt-1">
                                            {searchQuery
                                                ? "Coba ubah kata kunci pencarian."
                                                : "Tekan Tambah Bahan untuk mulai mencatat stok."}
                                        </p>
                                    </div>
                                )}

                                {(bahanPagination.totalItems >= 10 ||
                                    bahanPagination.totalPages > 1) && (
                                    <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
                                        <BahanBajuPagination
                                            currentPage={
                                                bahanPagination.currentPage
                                            }
                                            totalPages={
                                                bahanPagination.totalPages
                                            }
                                            totalItems={
                                                bahanPagination.totalItems
                                            }
                                            startItem={
                                                bahanPagination.startItem
                                            }
                                            endItem={bahanPagination.endItem}
                                            pages={bahanPagination.pages}
                                            hasPrev={bahanPagination.hasPrev}
                                            hasNext={bahanPagination.hasNext}
                                            itemLabel="bahan"
                                            onPageChange={
                                                bahanPagination.goToPage
                                            }
                                            onPrev={bahanPagination.prevPage}
                                            onNext={bahanPagination.nextPage}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === "katalog" && (
                            <div className="space-y-3 w-full">
                                {bahanPagination.paginatedItems.length > 0 ? (
                                    bahanPagination.paginatedItems.map(
                                        (item) => (
                                            <div
                                                key={item.id}
                                                className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-3"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <BahanThumbnail
                                                        imageUrl={item.imageUrl}
                                                        alt={item.nama}
                                                        size="sm"
                                                        onPreview={
                                                            setPreviewImage
                                                        }
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <div className="min-w-0">
                                                                <h3 className="text-sm font-bold text-slate-900 truncate">
                                                                    {item.nama}
                                                                </h3>
                                                                <span
                                                                    className={cn(
                                                                        "mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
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
                                                                    {item.status ||
                                                                        "Tersedia"}
                                                                </span>
                                                            </div>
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
                                                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2 italic">
                                                            {item.deskripsi ||
                                                                "Tidak ada deskripsi"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                                                    <div className="text-xs font-extrabold text-blue-600">
                                                        <span className="text-[11px] font-medium text-slate-500 mr-1.5">
                                                            Harga Jual:
                                                        </span>
                                                        Rp{" "}
                                                        {new Intl.NumberFormat(
                                                            "id-ID",
                                                        ).format(
                                                            item.harga || 0,
                                                        )}
                                                    </div>
                                                    <span className="text-[11px] text-slate-400">
                                                        {new Date(
                                                            item.createdAt,
                                                        ).toLocaleDateString(
                                                            "id-ID",
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        ),
                                    )
                                ) : (
                                    <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center shadow-xs">
                                        <Package className="w-10 h-10 text-slate-300 mb-2" />
                                        <p className="text-xs font-bold text-slate-700">
                                            {searchQuery
                                                ? "Bahan tidak ditemukan"
                                                : "Belum ada bahan katalog"}
                                        </p>
                                        <p className="text-[11px] text-slate-400 mt-1">
                                            {searchQuery
                                                ? "Coba ubah kata kunci pencarian."
                                                : "Tambahkan bahan agar tampil di katalog penjualan."}
                                        </p>
                                    </div>
                                )}

                                {(bahanPagination.totalItems >= 10 ||
                                    bahanPagination.totalPages > 1) && (
                                    <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
                                        <BahanBajuPagination
                                            currentPage={
                                                bahanPagination.currentPage
                                            }
                                            totalPages={
                                                bahanPagination.totalPages
                                            }
                                            totalItems={
                                                bahanPagination.totalItems
                                            }
                                            startItem={
                                                bahanPagination.startItem
                                            }
                                            endItem={bahanPagination.endItem}
                                            pages={bahanPagination.pages}
                                            hasPrev={bahanPagination.hasPrev}
                                            hasNext={bahanPagination.hasNext}
                                            itemLabel="bahan"
                                            onPageChange={
                                                bahanPagination.goToPage
                                            }
                                            onPrev={bahanPagination.prevPage}
                                            onNext={bahanPagination.nextPage}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === "riwayat" && (
                            <div className="space-y-3 w-full">
                                {historyPagination.paginatedItems.length > 0 ? (
                                    historyPagination.paginatedItems.map(
                                        (hist) => (
                                            <div
                                                key={hist.id}
                                                className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-2"
                                            >
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-[11px] font-semibold text-slate-500">
                                                        {new Date(
                                                            hist.createdAt,
                                                        ).toLocaleString(
                                                            "id-ID",
                                                            {
                                                                dateStyle:
                                                                    "short",
                                                                timeStyle:
                                                                    "short",
                                                            },
                                                        )}
                                                    </span>
                                                    <span
                                                        className={cn(
                                                            "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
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
                                                                        : "bg-slate-50 text-slate-600 border-slate-200",
                                                        )}
                                                    >
                                                        {hist.aksi}
                                                    </span>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-900">
                                                    {hist.namaBahan ||
                                                        hist.bahan?.nama ||
                                                        "Terhapus"}
                                                </h3>
                                                <span className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded px-2 py-0.5 w-fit">
                                                    Aktor:{" "}
                                                    {hist.actor || "System"}
                                                </span>
                                                <div className="flex items-start gap-1.5 mt-0.5">
                                                    <Info className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                                    <span className="text-xs text-slate-500 italic leading-relaxed">
                                                        {hist.keterangan || "-"}
                                                    </span>
                                                </div>
                                            </div>
                                        ),
                                    )
                                ) : (
                                    <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center shadow-xs">
                                        <History className="w-10 h-10 text-slate-300 mb-2" />
                                        <p className="text-xs font-bold text-slate-700">
                                            {searchQuery
                                                ? "Riwayat tidak ditemukan"
                                                : "Belum ada riwayat aktivitas"}
                                        </p>
                                        <p className="text-[11px] text-slate-400 mt-1">
                                            {searchQuery
                                                ? "Coba ubah kata kunci pencarian."
                                                : "Perubahan stok akan tercatat otomatis di sini."}
                                        </p>
                                    </div>
                                )}

                                {(historyPagination.totalItems >= 10 ||
                                    historyPagination.totalPages > 1) && (
                                    <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
                                        <BahanBajuPagination
                                            currentPage={
                                                historyPagination.currentPage
                                            }
                                            totalPages={
                                                historyPagination.totalPages
                                            }
                                            totalItems={
                                                historyPagination.totalItems
                                            }
                                            startItem={
                                                historyPagination.startItem
                                            }
                                            endItem={historyPagination.endItem}
                                            pages={historyPagination.pages}
                                            hasPrev={historyPagination.hasPrev}
                                            hasNext={historyPagination.hasNext}
                                            itemLabel="riwayat"
                                            onPageChange={
                                                historyPagination.goToPage
                                            }
                                            onPrev={historyPagination.prevPage}
                                            onNext={historyPagination.nextPage}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Image Preview Lightbox */}
            {previewImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pratinjau gambar bahan"
                    className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setPreviewImage(null)}
                >
                    <button
                        type="button"
                        aria-label="Tutup pratinjau gambar"
                        onClick={() => setPreviewImage(null)}
                        className="absolute top-4 right-4 p-3 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div
                        className="relative max-w-full max-h-full flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={previewImage}
                            alt="Pratinjau penuh bahan"
                            className="rounded-xl shadow-2xl border-2 border-white/20 object-contain max-w-[92vw] max-h-[85vh]"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
