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
import { DeleteConfirmationModal } from "~/components/ui/delete-confirmation-modal";
import { cn } from "~/lib/utils";
import { useBahanBaju, resolveBahanAssetUrl } from "~/hooks/useBahanBaju";
import { BahanActionDropdown } from "../components/BahanActionDropdown";
import { BahanThumbnail } from "../components/BahanThumbnail";
import { BahanBajuPagination } from "../components/BahanBajuPagination";
import { BahanHeroBanner } from "../components/BahanHeroBanner";
import { BahanStatsGrid } from "../components/BahanStatsGrid";
import type { BahanBajuItem, BahanBajuTab } from "~/types/bahanBaju";

const TAB_OPTIONS: { id: BahanBajuTab; label: string; icon: typeof Package }[] = [
    { id: "penyubliman", label: "Penyubliman", icon: Package },
    { id: "katalog", label: "Katalog", icon: ShoppingBag },
    { id: "riwayat", label: "Riwayat", icon: History },
];

function getBahanStatusBadgeClass(status?: string) {
    if (!status || status === "Tersedia") {
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    if (status === "Menipis" || status === "Tipis") {
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
    return "bg-red-50 text-red-700 border-red-200";
}

function getHistoryActionBadgeClass(aksi: string) {
    if (aksi === "TAMBAH") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (aksi === "KURANG") return "bg-orange-50 text-orange-700 border-orange-200";
    if (aksi === "RUSAK" || aksi === "HAPUS") return "bg-red-50 text-red-700 border-red-200";
    if (aksi === "BUAT") return "bg-slate-900 text-white border-slate-900";
    return "bg-slate-50 text-slate-600 border-slate-200";
}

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

    const renderBahanCard = (item: BahanBajuItem, mode: "penyubliman" | "katalog") => {
        const notaUrl = resolveBahanAssetUrl(item.buktiNotaUrl);

        return (
            <article
                key={`${mode}-${item.id}`}
                className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col gap-3"
            >
                <div className="flex items-start gap-3">
                    <BahanThumbnail
                        imageUrl={item.imageUrl}
                        alt={item.nama}
                        size="sm"
                        onPreview={setPreviewImage}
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
                                        getBahanStatusBadgeClass(item.status),
                                    )}
                                >
                                    {item.status || "Tersedia"}
                                </span>
                            </div>
                            <BahanActionDropdown
                                itemName={item.nama}
                                onView={() =>
                                    navigate(`${basePath}/detail/${item.uuid || item.id}`)
                                }
                                onEdit={() =>
                                    navigate(`${basePath}/edit/${item.uuid || item.id}`)
                                }
                                onDelete={() => handleDeleteClick(item.id, item.nama)}
                            />
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                            {item.deskripsi || "Tidak ada deskripsi"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    {mode === "penyubliman" ? (
                        <>
                            <div className="text-xs font-bold text-[#D25026]">
                                <span className="text-[11px] font-medium text-slate-500 mr-1.5">
                                    Harga Beli:
                                </span>
                                Rp {new Intl.NumberFormat("id-ID").format(item.hargaBeli || 0)}
                            </div>
                            {notaUrl ? (
                                <a
                                    href={notaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold text-slate-900 underline min-h-[36px] inline-flex items-center"
                                >
                                    Lihat Nota
                                </a>
                            ) : (
                                <span className="text-[11px] text-slate-400">
                                    Tidak ada nota
                                </span>
                            )}
                        </>
                    ) : (
                        <>
                            <div className="text-xs font-bold text-slate-900">
                                <span className="text-[11px] font-medium text-slate-500 mr-1.5">
                                    Harga Jual:
                                </span>
                                Rp {new Intl.NumberFormat("id-ID").format(item.harga || 0)}
                            </div>
                            <span className="text-[11px] text-slate-400">
                                {new Date(item.createdAt).toLocaleDateString("id-ID")}
                            </span>
                        </>
                    )}
                </div>
            </article>
        );
    };

    return (
        <div className="w-full min-h-full bg-[#FAFAFA] pb-8 relative">
            {toast && (
                <div className="fixed top-16 left-4 right-4 z-[9999]">
                    <Toast
                        title={toast.title}
                        variant={toast.variant}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Hapus Bahan"
                description="Hapus bahan ini dan seluruh riwayat stoknya?"
                itemName={bahanToDelete?.nama}
            />

            <div className="p-4 space-y-4">
                <BahanHeroBanner
                    compact
                    onAddClick={() => navigate(`${basePath}/create`)}
                />

                <BahanStatsGrid compact metrics={summaryMetrics} />

                <div className="bg-white p-3 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="grid grid-cols-3 gap-1.5">
                        {TAB_OPTIONS.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[44px] rounded-xl text-xs font-bold transition-colors cursor-pointer",
                                        isActive
                                            ? "bg-slate-950 text-white"
                                            : "bg-slate-50 text-slate-600 active:bg-slate-100",
                                    )}
                                >
                                    <Icon className="w-3.5 h-3.5 shrink-0" />
                                    <span className="truncate">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={searchPlaceholder}
                            aria-label={searchPlaceholder}
                            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#D25026] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D25026]/20"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <Loader2 className="w-7 h-7 animate-spin text-[#D25026]" />
                        <p className="text-xs font-semibold text-slate-500">
                            Memuat data bahan baku...
                        </p>
                    </div>
                ) : error ? (
                    <div className="bg-white p-6 rounded-2xl border border-red-200 text-center flex flex-col items-center gap-3">
                        <AlertCircle className="w-9 h-9 text-red-500" />
                        <p className="text-xs font-semibold text-slate-700">{error}</p>
                        <Button
                            onClick={retryFetch}
                            className="min-h-[44px] px-5 bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-bold"
                        >
                            Coba Lagi
                        </Button>
                    </div>
                ) : activeTab === "penyubliman" || activeTab === "katalog" ? (
                    <div className="space-y-3 w-full">
                        {bahanPagination.paginatedItems.length > 0 ? (
                            bahanPagination.paginatedItems.map((item) =>
                                renderBahanCard(item, activeTab),
                            )
                        ) : (
                            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 text-center flex flex-col items-center">
                                <Package className="w-10 h-10 text-slate-300 mb-2" />
                                <p className="text-xs font-bold text-slate-700">
                                    {searchQuery
                                        ? "Bahan tidak ditemukan"
                                        : activeTab === "katalog"
                                          ? "Belum ada bahan katalog"
                                          : "Belum ada bahan baku"}
                                </p>
                                <p className="text-[11px] text-slate-500 mt-1">
                                    {searchQuery
                                        ? "Coba ubah kata kunci pencarian."
                                        : "Tekan Tambah Bahan untuk mulai mencatat stok."}
                                </p>
                            </div>
                        )}

                        {(bahanPagination.totalItems >= 10 ||
                            bahanPagination.totalPages > 1) && (
                            <div className="rounded-2xl border border-slate-200/80 overflow-hidden">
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
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="space-y-3 w-full">
                        {historyPagination.paginatedItems.length > 0 ? (
                            historyPagination.paginatedItems.map((hist) => (
                                <article
                                    key={hist.id}
                                    className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col gap-2"
                                >
                                    <div className="flex justify-between items-center gap-2">
                                        <span className="text-[11px] font-semibold text-slate-500">
                                            {new Date(hist.createdAt).toLocaleString("id-ID", {
                                                dateStyle: "short",
                                                timeStyle: "short",
                                            })}
                                        </span>
                                        <span
                                            className={cn(
                                                "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
                                                getHistoryActionBadgeClass(hist.aksi),
                                            )}
                                        >
                                            {hist.aksi}
                                        </span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900">
                                        {hist.namaBahan || hist.bahan?.nama || "Terhapus"}
                                    </h3>
                                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-200/80 rounded px-2 py-0.5 w-fit">
                                        Aktor: {hist.actor || "System"}
                                    </span>
                                    <div className="flex items-start gap-1.5 mt-0.5">
                                        <Info className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                        <span className="text-xs text-slate-600 leading-relaxed">
                                            {hist.keterangan || "-"}
                                        </span>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 text-center flex flex-col items-center">
                                <History className="w-10 h-10 text-slate-300 mb-2" />
                                <p className="text-xs font-bold text-slate-700">
                                    {searchQuery
                                        ? "Riwayat tidak ditemukan"
                                        : "Belum ada riwayat aktivitas"}
                                </p>
                                <p className="text-[11px] text-slate-500 mt-1">
                                    {searchQuery
                                        ? "Coba ubah kata kunci pencarian."
                                        : "Perubahan stok akan tercatat otomatis di sini."}
                                </p>
                            </div>
                        )}

                        {(historyPagination.totalItems >= 10 ||
                            historyPagination.totalPages > 1) && (
                            <div className="rounded-2xl border border-slate-200/80 overflow-hidden">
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
                            </div>
                        )}
                    </div>
                )}
            </div>

            {previewImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pratinjau gambar bahan"
                    className="fixed inset-0 z-[100] bg-slate-950/90 flex items-center justify-center p-4"
                    onClick={() => setPreviewImage(null)}
                >
                    <button
                        type="button"
                        aria-label="Tutup pratinjau gambar"
                        onClick={() => setPreviewImage(null)}
                        className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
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
                            className="rounded-xl border border-white/20 object-contain max-w-[92vw] max-h-[85vh]"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
