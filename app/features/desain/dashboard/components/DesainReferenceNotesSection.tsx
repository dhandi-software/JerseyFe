import { useState } from "react";
import { Image as ImageIcon, FileText, Video, ExternalLink, Edit3, Loader2 } from "lucide-react";
import { UPLOADS_URL } from "~/api/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import type { DesainOrderItem } from "~/types";

interface DesainReferenceNotesSectionProps {
    order: DesainOrderItem;
    onUpdateNotesAndVideo: (
        orderId: number,
        payload: { videoUrl?: string; adminNote?: string; designNote?: string }
    ) => Promise<boolean>;
    variant?: "desktop" | "mobile";
}

function toSafeHttpUrl(rawUrl?: string | null): string | null {
    if (!rawUrl) return null;
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
        const parsed = new URL(withProtocol);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return parsed.toString();
        }
    } catch {
        return null;
    }
    return null;
}

function getEmbedVideoUrl(url?: string | null): string | null {
    const safeUrl = toSafeHttpUrl(url);
    if (!safeUrl) return null;
    try {
        if (safeUrl.includes("youtube.com/watch")) {
            const parsed = new URL(safeUrl);
            const v = parsed.searchParams.get("v");
            if (v) return `https://www.youtube.com/embed/${v}`;
        }
        if (safeUrl.includes("youtu.be/")) {
            const id = safeUrl.split("youtu.be/")[1]?.split("?")[0];
            if (id) return `https://www.youtube.com/embed/${id}`;
        }
        if (safeUrl.includes("drive.google.com/file/d/")) {
            const match = safeUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
            if (match && match[1]) return `https://drive.google.com/file/d/${match[1]}/preview`;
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
                    <ExternalLink size={12} className="inline shrink-0" />
                </a>
            );
        }
        return part;
    });
}

export function DesainReferenceNotesSection({
    order,
    onUpdateNotesAndVideo,
    variant = "desktop",
}: DesainReferenceNotesSectionProps) {
    const isMobile = variant === "mobile";
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [tempVideoUrl, setTempVideoUrl] = useState(order.videoUrl || "");
    const [tempAdminNote, setTempAdminNote] = useState(order.adminNote || "");
    const [isSaving, setIsSaving] = useState(false);

    const designUrl = order.designUrl
        ? order.designUrl.startsWith("http")
            ? order.designUrl
            : `${UPLOADS_URL}${order.designUrl.startsWith("/") ? "" : "/"}${order.designUrl}`
        : null;

    const handleOpenEditModal = () => {
        setTempVideoUrl(order.videoUrl || "");
        setTempAdminNote(order.adminNote || "");
        setIsEditModalOpen(true);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const ok = await onUpdateNotesAndVideo(order.rawId, {
                videoUrl: tempVideoUrl.trim() || "",
                adminNote: tempAdminNote.trim() || "",
            });
            if (ok) {
                setIsEditModalOpen(false);
            }
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="bg-white p-5 md:p-7 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#D25026] flex items-center justify-center border border-orange-100 shrink-0">
                        <ImageIcon size={18} />
                    </div>
                    <div>
                        <h3 className={isMobile ? "text-sm font-black uppercase tracking-wide text-slate-900" : "text-base font-black uppercase tracking-wide text-slate-900"}>
                            Referensi Desain & Catatan Pelanggan
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                            Lampiran acuan awal dan instruksi dari pelanggan
                        </p>
                    </div>
                </div>

                <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-600 block">
                        Lampiran Referensi Desain:
                    </span>
                    {designUrl ? (
                        <div className="w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center p-3">
                            {order.designUrl?.toLowerCase().endsWith(".pdf") ? (
                                <div className="w-full py-10 bg-red-50/70 flex flex-col items-center justify-center rounded-xl gap-3">
                                    <FileText className="w-10 h-10 text-red-600" />
                                    <a
                                        href={designUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 min-h-[40px]"
                                    >
                                        Buka Referensi (PDF)
                                        <ExternalLink size={13} />
                                    </a>
                                </div>
                            ) : (
                                <a
                                    href={designUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Klik untuk membuka ukuran penuh"
                                    className="block w-full"
                                >
                                    <img
                                        src={designUrl}
                                        alt="Referensi Desain Pelanggan"
                                        className="w-full h-auto max-h-[320px] object-contain mx-auto rounded-xl"
                                    />
                                </a>
                            )}
                        </div>
                    ) : (
                        <div className="w-full py-8 bg-slate-50 rounded-2xl flex items-center justify-center border border-dashed border-slate-200">
                            <p className="text-xs font-semibold text-slate-400">
                                Tidak ada file referensi gambar dari pelanggan
                            </p>
                        </div>
                    )}
                </div>

                <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-600 block">
                        Catatan Pelanggan / Desain:
                    </span>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                        <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed">
                            {renderLinkedText(order.designNote) || (
                                <span className="text-slate-400 italic">
                                    Tidak ada catatan khusus dari pelanggan.
                                </span>
                            )}
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-5 md:p-7 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#D25026] flex items-center justify-center border border-orange-100 shrink-0">
                            <Video size={18} />
                        </div>
                        <div>
                            <h3 className={isMobile ? "text-sm font-black uppercase tracking-wide text-slate-900" : "text-base font-black uppercase tracking-wide text-slate-900"}>
                                Catatan Internal & Video Produksi
                            </h3>
                            <p className="text-xs text-slate-500 font-medium">
                                Koordinasi tim desain/admin & tautan video dokumentasi
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleOpenEditModal}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-50 text-[#D25026] hover:bg-orange-100 border border-orange-200/70 transition-colors cursor-pointer shrink-0 min-h-[44px]"
                    >
                        <Edit3 size={13} />
                        <span>Edit Catatan & Video</span>
                    </button>
                </div>

                <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-600 block">
                        Catatan Internal Admin / Desainer:
                    </span>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                        <p className="text-xs md:text-sm text-slate-800 font-medium leading-relaxed">
                            {order.adminNote ? (
                                renderLinkedText(order.adminNote)
                            ) : (
                                <span className="text-slate-400 italic">
                                    Belum ada catatan internal. Klik &ldquo;Edit Catatan &amp; Video&rdquo; untuk menambahkan.
                                </span>
                            )}
                        </p>
                    </div>
                </div>

                <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-600 block">
                        Tautan Video Produksi:
                    </span>
                    {toSafeHttpUrl(order.videoUrl) ? (
                        <div className="bg-slate-900 rounded-2xl p-4 md:p-5 text-white space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                                    <Video size={14} />
                                    Video Dokumentasi
                                </span>
                                <a
                                    href={toSafeHttpUrl(order.videoUrl)!}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition-colors"
                                >
                                    <span>Buka Video</span>
                                    <ExternalLink size={12} />
                                </a>
                            </div>
                            {getEmbedVideoUrl(order.videoUrl) ? (
                                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10">
                                    <iframe
                                        src={getEmbedVideoUrl(order.videoUrl)!}
                                        title="Preview Video Produksi"
                                        className="w-full h-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            ) : (
                                <a
                                    href={toSafeHttpUrl(order.videoUrl)!}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-orange-300 hover:underline truncate"
                                >
                                    {toSafeHttpUrl(order.videoUrl)}
                                </a>
                            )}
                        </div>
                    ) : (
                        <div className="p-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 text-center">
                            <p className="text-xs text-slate-400 font-medium">
                                Belum ada tautan video produksi yang ditambahkan.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogContent className="max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 font-geist">
                    <DialogHeader>
                        <DialogTitle className="text-base font-black uppercase tracking-wide text-slate-900 flex items-center gap-2">
                            <Edit3 className="text-[#D25026]" size={18} />
                            Edit Catatan Internal & Link Video
                        </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className="text-xs font-bold text-slate-700 block mb-1.5">
                                Link Video Produksi (YouTube / Google Drive / TikTok / URL)
                            </label>
                            <input
                                type="url"
                                value={tempVideoUrl}
                                onChange={(e) => setTempVideoUrl(e.target.value)}
                                placeholder="https://youtube.com/watch?v=... atau tautan video lainnya"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D25026]"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-700 block mb-1.5">
                                Catatan Internal Admin / Desainer
                            </label>
                            <textarea
                                rows={4}
                                value={tempAdminNote}
                                onChange={(e) => setTempAdminNote(e.target.value)}
                                placeholder="Tambahkan catatan progres desain, spesifikasi bahan, atau instruksi produksi..."
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D25026]"
                            />
                        </div>
                        <div className="flex justify-end gap-2.5 pt-2">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setIsEditModalOpen(false)}
                                className="px-4 py-2 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer"
                            >
                                Batal
                            </Button>
                            <Button
                                type="button"
                                disabled={isSaving}
                                onClick={handleSave}
                                className="px-5 py-2.5 bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 min-h-[44px] cursor-pointer"
                            >
                                {isSaving ? <Loader2 size={14} className="animate-spin" /> : null}
                                Simpan Perubahan
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
