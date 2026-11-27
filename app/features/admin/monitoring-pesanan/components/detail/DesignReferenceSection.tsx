import { useState } from "react";
import {
    Image as ImageIcon,
    FileText,
    Video,
    ExternalLink,
    Edit3,
    Loader2,
    ShoppingBag,
    ZoomIn,
} from "lucide-react";
import { UPLOADS_URL } from "~/api/client";
import { formatRupiah, cn } from "~/lib/utils";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { resolveUploadImageUrl } from "../../utils";
import type { MonitoringOrder, BahanItem } from "~/types";

interface DesignReferenceSectionProps {
    order: MonitoringOrder;
    currentBahan?: BahanItem;
    onUpdateNotesAndVideo?: (
        orderId: number,
        data: { videoUrl?: string; adminNote?: string; designNote?: string },
    ) => Promise<any>;
    variant?: "desktop" | "mobile";
    isMobile?: boolean;
}

interface PreviewImageState {
    url: string;
    title: string;
}

function getEmbedVideoUrl(url?: string | null): string | null {
    if (!url) return null;
    try {
        const clean = url.trim();
        if (clean.includes("youtube.com/watch")) {
            const parsed = new URL(clean);
            const v = parsed.searchParams.get("v");
            if (v) return `https://www.youtube.com/embed/${v}`;
        }
        if (clean.includes("youtu.be/")) {
            const id = clean.split("youtu.be/")[1]?.split("?")[0];
            if (id) return `https://www.youtube.com/embed/${id}`;
        }
        if (clean.includes("drive.google.com/file/d/")) {
            const match = clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
            if (match && match[1]) {
                return `https://drive.google.com/file/d/${match[1]}/preview`;
            }
        }
    } catch {
        return null;
    }
    return null;
}

function renderLinkedText(text?: string | null) {
    if (!text) return null;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, index) => {
        if (part.match(urlRegex)) {
            return (
                <a
                    key={index}
                    href={part}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#D25026] hover:underline font-bold inline-flex items-center gap-1 break-all"
                >
                    {part}
                    <ExternalLink size={11} className="inline shrink-0" />
                </a>
            );
        }
        return part;
    });
}

export function DesignReferenceSection({
    order,
    currentBahan,
    onUpdateNotesAndVideo,
    variant,
    isMobile = false,
}: DesignReferenceSectionProps) {
    const mobileMode = variant === "mobile" || isMobile;
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState<PreviewImageState | null>(
        null,
    );
    const [tempVideoUrl, setTempVideoUrl] = useState(order.videoUrl || "");
    const [tempAdminNote, setTempAdminNote] = useState(order.adminNote || "");
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!onUpdateNotesAndVideo) return;
        setIsSaving(true);
        try {
            await onUpdateNotesAndVideo(order.rawId, {
                videoUrl: tempVideoUrl.trim() || "",
                adminNote: tempAdminNote.trim() || "",
            });
            setIsEditModalOpen(false);
        } finally {
            setIsSaving(false);
        }
    };

    const designUrl = order.designUrl
        ? order.designUrl.startsWith("http")
            ? order.designUrl
            : `${UPLOADS_URL}${order.designUrl.startsWith("/") ? "" : "/"}${order.designUrl}`
        : null;
    const productImageUrl = resolveUploadImageUrl(currentBahan?.imageUrl);
    const productName = order.product || currentBahan?.nama || "Custom Jersey";

    const getStockBadgeClass = (status?: string) => {
        const normalized = (status || "").toLowerCase();
        if (normalized.includes("habis")) {
            return "bg-rose-50 text-rose-700 border-rose-200";
        }
        if (normalized.includes("menipis") || normalized.includes("tipis")) {
            return "bg-amber-50 text-amber-700 border-amber-200";
        }
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    };

    return (
        <div className="space-y-4">
            {!mobileMode && (
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-3 italic">
                    <div className="w-8 h-8 bg-white rounded-xl shadow-xs flex items-center justify-center border border-slate-100">
                        <ImageIcon className="text-[#D25026]" size={16} />
                    </div>
                    Produk, Referensi Desain &amp; Catatan
                </h3>
            )}

            <div
                className={cn(
                    "space-y-5",
                    !mobileMode &&
                        "bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6",
                )}
            >
                <div className="space-y-2">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Produk / Bahan Pesanan
                    </p>

                    <div
                        className={cn(
                            "rounded-2xl bg-slate-50 border border-slate-200/80 overflow-hidden",
                            mobileMode
                                ? "p-3 space-y-3"
                                : "p-4 flex flex-col sm:flex-row sm:items-center gap-4",
                        )}
                    >
                        {productImageUrl ? (
                            <button
                                type="button"
                                onClick={() =>
                                    setPreviewImage({
                                        url: productImageUrl,
                                        title: `Foto Produk: ${productName}`,
                                    })
                                }
                                title="Klik untuk memperbesar foto produk"
                                className={cn(
                                    "relative rounded-xl border border-slate-200 bg-white overflow-hidden group cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D25026]/40",
                                    mobileMode
                                        ? "w-full aspect-[16/10] flex items-center justify-center p-2"
                                        : "w-28 h-28 shrink-0 flex items-center justify-center p-1.5",
                                )}
                            >
                                <img
                                    src={productImageUrl}
                                    alt={productName}
                                    className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-200"
                                />
                                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/80 text-white text-[10px] font-bold">
                                    <ZoomIn size={12} />
                                    <span>Perbesar</span>
                                </span>
                            </button>
                        ) : (
                            <div
                                className={cn(
                                    "rounded-xl border border-slate-200 bg-white flex flex-col items-center justify-center text-slate-400",
                                    mobileMode
                                        ? "w-full h-28"
                                        : "w-24 h-24 shrink-0",
                                )}
                            >
                                <ShoppingBag size={24} />
                                <span className="text-[10px] font-bold uppercase tracking-wider mt-1">
                                    Tanpa Foto
                                </span>
                            </div>
                        )}

                        <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                                    {productName}
                                </h4>
                                {currentBahan?.status && (
                                    <span
                                        className={cn(
                                            "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                                            getStockBadgeClass(
                                                currentBahan.status,
                                            ),
                                        )}
                                    >
                                        Stok: {currentBahan.status}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800">
                                    Jumlah: {order.qty} Unit
                                </span>
                                {currentBahan?.harga ? (
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200/70 text-xs font-bold text-[#D25026]">
                                        {formatRupiah(currentBahan.harga)} / pcs
                                    </span>
                                ) : null}
                            </div>

                            {currentBahan?.deskripsi ? (
                                <p className="text-xs text-slate-600 leading-relaxed">
                                    {currentBahan.deskripsi}
                                </p>
                            ) : null}
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                            Lampiran Referensi Desain
                        </p>
                        {designUrl &&
                            !order.designUrl?.toLowerCase().endsWith(".pdf") && (
                                <a
                                    href={designUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D25026] hover:underline"
                                >
                                    <span>Buka Asli</span>
                                    <ExternalLink size={12} />
                                </a>
                            )}
                    </div>

                    {designUrl ? (
                        <div className="w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 p-2.5">
                            {order.designUrl?.toLowerCase().endsWith(".pdf") ? (
                                <div className="w-full h-36 bg-red-50 flex flex-col items-center justify-center rounded-xl">
                                    <FileText className="w-9 h-9 text-red-500 mb-2" />
                                    <a
                                        href={designUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 underline"
                                    >
                                        Buka Referensi (PDF)
                                    </a>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPreviewImage({
                                            url: designUrl,
                                            title: "Referensi Desain Pelanggan",
                                        })
                                    }
                                    className="relative w-full bg-white rounded-xl border border-slate-200/80 overflow-hidden flex items-center justify-center p-2 cursor-pointer group"
                                >
                                    <img
                                        src={designUrl}
                                        alt="Referensi Desain Pelanggan"
                                        className="w-full h-auto max-h-[360px] object-contain mx-auto rounded-lg"
                                    />
                                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900/85 text-white text-[11px] font-bold shadow-xs">
                                        <ZoomIn size={13} />
                                        <span>Tap untuk Perbesar</span>
                                    </span>
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="w-full h-24 bg-slate-50 rounded-2xl flex items-center justify-center border border-dashed border-slate-300">
                            <p className="text-xs font-semibold text-slate-400">
                                Tidak ada lampiran referensi desain
                            </p>
                        </div>
                    )}
                </div>

                <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Catatan Pelanggan / Desain
                    </p>
                    <div className="bg-slate-50 p-3.5 md:p-4 rounded-xl border border-slate-200/80">
                        <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                            {renderLinkedText(order.designNote) ||
                                "Tidak ada catatan tambahan dari pelanggan."}
                        </p>
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                            <Video size={13} className="text-[#D25026]" />
                            Catatan Internal &amp; Video
                        </p>
                        {onUpdateNotesAndVideo && (
                            <button
                                type="button"
                                onClick={() => {
                                    setTempVideoUrl(order.videoUrl || "");
                                    setTempAdminNote(order.adminNote || "");
                                    setIsEditModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-xl text-[11px] font-bold bg-orange-50 text-[#D25026] hover:bg-orange-100 transition-colors cursor-pointer"
                            >
                                <Edit3 size={12} />
                                Edit Catatan &amp; Video
                            </button>
                        )}
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                            Catatan Admin / Desainer
                        </span>
                        <p className="text-xs text-slate-800 leading-relaxed">
                            {order.adminNote ? (
                                renderLinkedText(order.adminNote)
                            ) : (
                                <span className="text-slate-400">
                                    Belum ada catatan internal.
                                </span>
                            )}
                        </p>
                    </div>

                    {order.videoUrl ? (
                        <div className="bg-slate-900 rounded-2xl p-4 text-white space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D25026] flex items-center gap-1.5">
                                    <Video size={13} /> Video Dokumentasi
                                </span>
                                <a
                                    href={order.videoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold transition-colors"
                                >
                                    Buka Video <ExternalLink size={10} />
                                </a>
                            </div>
                            {getEmbedVideoUrl(order.videoUrl) ? (
                                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10">
                                    <iframe
                                        src={getEmbedVideoUrl(order.videoUrl)!}
                                        title="Video Preview"
                                        className="w-full h-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            ) : (
                                <a
                                    href={order.videoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-orange-300 hover:underline truncate"
                                >
                                    {order.videoUrl}
                                </a>
                            )}
                        </div>
                    ) : (
                        <div className="p-3.5 rounded-xl border border-dashed border-slate-300 text-center">
                            <p className="text-xs text-slate-400">
                                Belum ada link video yang ditambahkan.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <Dialog
                open={previewImage !== null}
                onOpenChange={(open) => {
                    if (!open) setPreviewImage(null);
                }}
            >
                <DialogContent className="max-w-3xl w-[94vw] bg-white rounded-2xl p-4 sm:p-5 shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-sm font-extrabold text-slate-900 pr-8">
                            {previewImage?.title}
                        </DialogTitle>
                    </DialogHeader>
                    {previewImage && (
                        <div className="space-y-3">
                            <div className="w-full max-h-[70vh] rounded-xl bg-slate-100 border border-slate-200 overflow-auto flex items-center justify-center p-2">
                                <img
                                    src={previewImage.url}
                                    alt={previewImage.title}
                                    className="max-w-full max-h-[66vh] w-auto h-auto object-contain rounded-lg"
                                />
                            </div>
                            <div className="flex justify-end">
                                <a
                                    href={previewImage.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-slate-900 text-white text-xs font-bold"
                                >
                                    <span>Buka di Tab Baru</span>
                                    <ExternalLink size={13} />
                                </a>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogContent className="max-w-lg bg-white rounded-3xl p-6 shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                            <Edit3 className="text-[#D25026]" size={18} />
                            Edit Catatan &amp; Link Video
                        </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                                Link Video (YouTube / Google Drive / TikTok / URL)
                            </label>
                            <input
                                type="url"
                                value={tempVideoUrl}
                                onChange={(e) => setTempVideoUrl(e.target.value)}
                                placeholder="https://youtube.com/watch?v=... atau link video lain"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#D25026]"
                            />
                        </div>
                        <div>
                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                                Catatan Internal Admin / Desainer
                            </label>
                            <textarea
                                rows={4}
                                value={tempAdminNote}
                                onChange={(e) => setTempAdminNote(e.target.value)}
                                placeholder="Tambahkan catatan khusus produksi, instruksi desainer, dll..."
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#D25026]"
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setIsEditModalOpen(false)}
                                className="px-4 py-2 rounded-xl text-xs font-bold"
                            >
                                Batal
                            </Button>
                            <Button
                                type="button"
                                disabled={isSaving}
                                onClick={handleSave}
                                className="px-5 py-2 bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                            >
                                {isSaving ? (
                                    <Loader2 size={13} className="animate-spin" />
                                ) : null}
                                Simpan Perubahan
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
