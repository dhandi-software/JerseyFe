import { useMemo } from "react";
import { ZoomIn, Package, Users, FileText } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import type { Step1ConfirmDialogProps } from "~/types/buatPesanan";
import { formatRupiah } from "../utils";

export function Step1ConfirmDialog({
    isOpen,
    onOpenChange,
    onConfirm,
    customerName,
    activeProduct,
    isCustomMaterial,
    customMaterialName,
    materialPrice,
    totalCalculated,
    customDetails,
    pdfFile,
    onPreviewImage,
}: Step1ConfirmDialogProps) {
    const materialTitle = isCustomMaterial
        ? customMaterialName.trim() || "Bahan Kustom Baru"
        : activeProduct?.title || "-";

    const sizeSummary = useMemo(() => {
        const counts = new Map<string, number>();
        customDetails.forEach((d) => {
            const sz = d.size || "-";
            counts.set(sz, (counts.get(sz) || 0) + 1);
        });
        return Array.from(counts.entries());
    }, [customDetails]);

    const missingNumberCount = useMemo(
        () => customDetails.filter((d) => !d.number.trim()).length,
        [customDetails]
    );

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-3xl p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 max-h-[92vh] flex flex-col">
                <DialogHeader className="text-left space-y-1 pr-6">
                    <DialogTitle className="text-base sm:text-lg font-bold text-neutral-900">
                        Apakah Anda yakin anggota dan bahan bajunya sudah sesuai?
                    </DialogTitle>
                    <DialogDescription className="text-xs text-neutral-500">
                        Periksa kembali bahan baku dan daftar anggota untuk pesanan{" "}
                        <span className="font-semibold text-neutral-800">{customerName || "Pelanggan"}</span>{" "}
                        sebelum lanjut ke tahap desain.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 overflow-y-auto pr-1 my-2">
                    {/* Ringkasan Bahan Baku */}
                    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4 min-w-0">
                            {activeProduct?.image ? (
                                <button
                                    type="button"
                                    onClick={() =>
                                        onPreviewImage?.({
                                            imageUrl: activeProduct.image || "",
                                            title: materialTitle,
                                            status: activeProduct.status,
                                        })
                                    }
                                    className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border border-neutral-200 bg-white shrink-0 group cursor-pointer shadow-xs"
                                    title="Klik untuk perbesar foto bahan"
                                >
                                    <img
                                        src={activeProduct.image}
                                        alt={materialTitle}
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <ZoomIn className="w-6 h-6 text-white" />
                                    </span>
                                </button>
                            ) : (
                                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border border-neutral-200 bg-white flex items-center justify-center shrink-0 text-neutral-400">
                                    <Package className="w-10 h-10" />
                                </div>
                            )}

                            <div className="min-w-0">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                                    Bahan Baju Dipilih
                                </p>
                                <p className="text-sm font-bold text-neutral-900 truncate">
                                    {materialTitle}
                                </p>
                                <p className="text-xs text-neutral-600 mt-0.5">
                                    {formatRupiah(materialPrice)} / pcs
                                    {activeProduct?.status ? ` • ${activeProduct.status}` : ""}
                                </p>
                            </div>
                        </div>

                        <div className="text-right shrink-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                                Est. Total
                            </p>
                            <p className="text-sm sm:text-base font-bold text-[#D25026]">
                                {formatRupiah(totalCalculated)}
                            </p>
                        </div>
                    </div>

                    {/* Ringkasan Anggota */}
                    <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden">
                        <div className="px-3.5 py-2.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-neutral-700" />
                                <span className="text-xs font-bold text-neutral-900">
                                    Daftar Anggota ({pdfFile ? "Lampiran PDF" : `${customDetails.length} Orang`})
                                </span>
                            </div>

                            {!pdfFile && sizeSummary.length > 0 && (
                                <div className="flex items-center gap-1.5 flex-wrap">
                                    {sizeSummary.map(([sz, count]) => (
                                        <span
                                            key={sz}
                                            className="px-2 py-0.5 rounded-md bg-white border border-neutral-200 text-[11px] font-semibold text-neutral-700"
                                        >
                                            {sz}: {count}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {pdfFile ? (
                            <div className="p-4 flex items-center gap-3 text-xs text-neutral-700">
                                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                                <span className="font-medium truncate">{pdfFile.name}</span>
                            </div>
                        ) : (
                            <div className="max-h-56 overflow-y-auto divide-y divide-neutral-100">
                                {customDetails.map((d, idx) => (
                                    <div
                                        key={d.id}
                                        className="px-3.5 py-2 flex items-center justify-between gap-3 text-xs"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="w-5 h-5 rounded-md bg-neutral-100 text-neutral-600 font-bold text-[11px] flex items-center justify-center shrink-0">
                                                {idx + 1}
                                            </span>
                                            <span className="font-semibold text-neutral-900 uppercase truncate">
                                                {d.name}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            {d.number.trim() ? (
                                                <span className="px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-800 font-bold">
                                                    #{d.number.trim()}
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 rounded-md bg-neutral-50 text-neutral-400 text-[11px]">
                                                    Tanpa nomor
                                                </span>
                                            )}
                                            <span className="px-2 py-0.5 rounded-md bg-neutral-900 text-white font-bold">
                                                {d.size}
                                            </span>
                                            <span className="text-neutral-500 hidden sm:inline">
                                                {d.sleeve === "Lengan Panjang" ? "Panjang" : "Pendek"}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {!pdfFile && missingNumberCount > 0 && (
                        <p className="text-[11px] text-neutral-500">
                            Catatan: {missingNumberCount} anggota belum diisi nomor punggung (opsional).
                        </p>
                    )}
                </div>

                <DialogFooter className="gap-2 sm:gap-2 pt-2 border-t border-neutral-100">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        className="h-10 rounded-xl px-4 text-xs font-bold cursor-pointer"
                    >
                        Cek Lagi
                    </Button>
                    <Button
                        type="button"
                        onClick={onConfirm}
                        className="h-10 rounded-xl px-5 bg-[#D25026] hover:bg-[#B8411B] text-white text-xs font-bold cursor-pointer"
                    >
                        Ya, Lanjut ke Desain
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
