import { Image as ImageIcon, FileText, UploadCloud, ExternalLink, Loader2, RotateCcw, AlertCircle } from "lucide-react";
import { cn } from "~/lib/utils";
import { UPLOADS_URL } from "~/api/client";
import type { DesainOrderItem } from "~/types";

interface DesainMockupLayoutWorkspaceProps {
    order: DesainOrderItem;
    uploading: boolean;
    isDragging: boolean;
    setIsDragging: (dragging: boolean) => void;
    onUploadMockup: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    onCancelMockup: () => Promise<void>;
    onUploadLayout: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    onCancelLayout: () => Promise<void>;
}

function resolveMediaUrl(rawUrl?: string | null): string | null {
    if (!rawUrl) return null;
    if (rawUrl.startsWith("http")) return rawUrl;
    return `${UPLOADS_URL}${rawUrl.startsWith("/") ? "" : "/"}${rawUrl}`;
}

function ApprovalStatusBadge({ status }: { status?: string }) {
    if (status === "APPROVED") {
        return (
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-lg text-xs font-bold">
                Disetujui Pelanggan
            </span>
        );
    }
    if (status === "REVISI") {
        return (
            <span className="bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-lg text-xs font-bold">
                Revisi Diminta
            </span>
        );
    }
    if (status === "SENT") {
        return (
            <span className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-lg text-xs font-bold">
                Menunggu Persetujuan Pelanggan
            </span>
        );
    }
    return (
        <span className="bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 rounded-lg text-xs font-bold">
            Belum Dikirim
        </span>
    );
}

function FilePreviewBox({ url, label }: { url: string; label: string }) {
    const isPdf = url.toLowerCase().endsWith(".pdf");
    if (isPdf) {
        return (
            <div className="w-full py-10 bg-red-50/70 rounded-2xl border border-red-100 flex flex-col items-center justify-center gap-3">
                <FileText className="w-11 h-11 text-red-600" />
                <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors min-h-[40px]"
                >
                    <span>Buka {label} (PDF)</span>
                    <ExternalLink size={13} />
                </a>
            </div>
        );
    }
    return (
        <div className="relative w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center p-3">
            <a href={url} target="_blank" rel="noreferrer" title={`Klik untuk melihat ${label} ukuran penuh`} className="block w-full">
                <img
                    src={url}
                    alt={label}
                    className="w-full h-auto max-h-[360px] object-contain mx-auto rounded-xl"
                />
            </a>
        </div>
    );
}

export function DesainMockupLayoutWorkspace({
    order,
    uploading,
    isDragging,
    setIsDragging,
    onUploadMockup,
    onCancelMockup,
    onUploadLayout,
    onCancelLayout,
}: DesainMockupLayoutWorkspaceProps) {
    const mockupFullUrl = resolveMediaUrl(order.mockupUrl);
    const layoutFullUrl = resolveMediaUrl(order.layoutUrl);
    const showMockupSection = Boolean(order.isWorking || order.mockupUrl || order.status !== "DESAIN");
    const showLayoutSection = Boolean(order.status === "LAYOUT" || order.layoutUrl || ["PRINT", "FINISHING", "SELESAI"].includes(order.status));

    if (!showMockupSection && !showLayoutSection) {
        return null;
    }

    return (
        <div className="space-y-6">
            {showMockupSection && (
                <div className="bg-white p-5 md:p-7 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#D25026] flex items-center justify-center border border-orange-100 shrink-0">
                                <ImageIcon size={18} />
                            </div>
                            <div>
                                <h3 className="text-base font-black uppercase tracking-wide text-slate-900">
                                    Mockup Hasil Desain
                                </h3>
                                <p className="text-xs text-slate-500 font-medium">
                                    Unggah pratinjau desain jersey untuk ditinjau pelanggan
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500">Status Mockup:</span>
                            <ApprovalStatusBadge status={order.designStatus} />
                        </div>
                    </div>

                    {order.designStatus === "REVISI" && order.designFeedback && (
                        <div className="bg-red-50/80 p-4 rounded-2xl border border-red-200 flex items-start gap-3">
                            <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-red-800 uppercase tracking-wide">
                                    Catatan Revisi dari Pelanggan
                                </p>
                                <p className="text-xs md:text-sm text-red-700 font-medium leading-relaxed">
                                    {order.designFeedback}
                                </p>
                            </div>
                        </div>
                    )}

                    {mockupFullUrl ? (
                        <div className="space-y-4">
                            {order.status === "DESAIN" && order.designStatus === "REVISI" ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <span className="text-xs font-bold text-slate-600 block">
                                            Mockup Sebelumnya:
                                        </span>
                                        <FilePreviewBox url={mockupFullUrl} label="Mockup" />
                                    </div>
                                    <div className="space-y-2">
                                        <span className="text-xs font-bold text-slate-600 block">
                                            Unggah Revisi Mockup Baru:
                                        </span>
                                        <label
                                            onDragOver={(e) => {
                                                e.preventDefault();
                                                setIsDragging(true);
                                            }}
                                            onDragLeave={() => setIsDragging(false)}
                                            onDrop={(e) => {
                                                e.preventDefault();
                                                setIsDragging(false);
                                                const file = e.dataTransfer.files?.[0];
                                                if (file) onUploadMockup(file);
                                            }}
                                            className={cn(
                                                "flex flex-col items-center justify-center p-8 min-h-[260px] rounded-2xl border-2 border-dashed transition-colors cursor-pointer text-center",
                                                isDragging
                                                    ? "border-[#D25026] bg-orange-50/60"
                                                    : "border-slate-300 bg-slate-50 hover:border-[#D25026] hover:bg-orange-50/20"
                                            )}
                                        >
                                            <input
                                                type="file"
                                                accept="image/*,application/pdf"
                                                onChange={onUploadMockup}
                                                disabled={uploading}
                                                className="hidden"
                                            />
                                            <div className="pointer-events-none w-11 h-11 rounded-xl bg-orange-100/80 flex items-center justify-center text-[#D25026] mb-3">
                                                {uploading ? <Loader2 size={22} className="animate-spin" /> : <UploadCloud size={22} />}
                                            </div>
                                            <p className="pointer-events-none text-xs font-bold text-slate-800">
                                                {uploading ? "Mengunggah file revisi..." : "Klik atau tarik file revisi mockup ke sini"}
                                            </p>
                                            <p className="pointer-events-none text-xs text-slate-500 mt-1">
                                                Format PNG, JPG, JPEG, atau PDF (Maks. 10MB)
                                            </p>
                                        </label>
                                    </div>
                                </div>
                            ) : (
                                <FilePreviewBox url={mockupFullUrl} label="Mockup" />
                            )}

                            {order.status === "DESAIN" && order.isWorking && order.designStatus === "SENT" && (
                                <div className="flex justify-end pt-1">
                                    <button
                                        type="button"
                                        onClick={onCancelMockup}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold border border-red-200 transition-colors min-h-[44px] cursor-pointer"
                                    >
                                        <RotateCcw size={14} />
                                        <span>Batalkan Kirim Mockup</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : order.status === "DESAIN" &&
                        order.isWorking &&
                        (order.designStatus === "PENDING" || order.designStatus === "REVISI" || !order.designStatus) ? (
                        <label
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                const file = e.dataTransfer.files?.[0];
                                if (file) onUploadMockup(file);
                            }}
                            className={cn(
                                "flex flex-col items-center justify-center p-10 rounded-2xl border-2 border-dashed transition-colors cursor-pointer text-center",
                                isDragging
                                    ? "border-[#D25026] bg-orange-50/60"
                                    : "border-slate-300 bg-slate-50 hover:border-[#D25026] hover:bg-orange-50/20"
                            )}
                        >
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={onUploadMockup}
                                disabled={uploading}
                                className="hidden"
                            />
                            <div className="pointer-events-none w-12 h-12 rounded-2xl bg-orange-100/80 flex items-center justify-center text-[#D25026] mb-3">
                                {uploading ? <Loader2 size={24} className="animate-spin" /> : <UploadCloud size={24} />}
                            </div>
                            <p className="pointer-events-none text-sm font-bold text-slate-800">
                                {uploading ? "Sedang mengunggah file mockup..." : "Klik atau tarik file ke sini untuk mengunggah Mockup"}
                            </p>
                            <p className="pointer-events-none text-xs text-slate-500 mt-1">
                                Format PNG, JPG, JPEG, atau PDF (Maks. 10MB)
                            </p>
                        </label>
                    ) : (
                        <div className="w-full py-8 bg-slate-50 rounded-2xl flex items-center justify-center border border-dashed border-slate-200">
                            <p className="text-xs font-semibold text-slate-400">
                                {order.isWorking ? "Belum ada file mockup yang diunggah" : "Klik 'Mulai Kerja' di bagian bawah untuk mulai mengunggah mockup"}
                            </p>
                        </div>
                    )}
                </div>
            )}

            {showLayoutSection && (
                <div className="bg-white p-5 md:p-7 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#D25026] flex items-center justify-center border border-orange-100 shrink-0">
                                <ImageIcon size={18} />
                            </div>
                            <div>
                                <h3 className="text-base font-black uppercase tracking-wide text-slate-900">
                                    Layout Pola Cetak
                                </h3>
                                <p className="text-xs text-slate-500 font-medium">
                                    Unggah file pola cetak (layout) sebelum masuk tahap printing
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500">Status Layout:</span>
                            <ApprovalStatusBadge status={order.layoutStatus} />
                        </div>
                    </div>

                    {order.layoutStatus === "REVISI" && order.layoutFeedback && (
                        <div className="bg-red-50/80 p-4 rounded-2xl border border-red-200 flex items-start gap-3">
                            <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-red-800 uppercase tracking-wide">
                                    Catatan Revisi Layout dari Pelanggan
                                </p>
                                <p className="text-xs md:text-sm text-red-700 font-medium leading-relaxed">
                                    {order.layoutFeedback}
                                </p>
                            </div>
                        </div>
                    )}

                    {layoutFullUrl ? (
                        <div className="space-y-4">
                            {order.status === "LAYOUT" && order.layoutStatus === "REVISI" ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <span className="text-xs font-bold text-slate-600 block">
                                            Layout Sebelumnya:
                                        </span>
                                        <FilePreviewBox url={layoutFullUrl} label="Layout" />
                                    </div>
                                    <div className="space-y-2">
                                        <span className="text-xs font-bold text-slate-600 block">
                                            Unggah Revisi Layout Baru:
                                        </span>
                                        <label
                                            onDragOver={(e) => {
                                                e.preventDefault();
                                                setIsDragging(true);
                                            }}
                                            onDragLeave={() => setIsDragging(false)}
                                            onDrop={(e) => {
                                                e.preventDefault();
                                                setIsDragging(false);
                                                const file = e.dataTransfer.files?.[0];
                                                if (file) onUploadLayout(file);
                                            }}
                                            className={cn(
                                                "flex flex-col items-center justify-center p-8 min-h-[260px] rounded-2xl border-2 border-dashed transition-colors cursor-pointer text-center",
                                                isDragging
                                                    ? "border-[#D25026] bg-orange-50/60"
                                                    : "border-slate-300 bg-slate-50 hover:border-[#D25026] hover:bg-orange-50/20"
                                            )}
                                        >
                                            <input
                                                type="file"
                                                accept="image/*,application/pdf"
                                                onChange={onUploadLayout}
                                                disabled={uploading}
                                                className="hidden"
                                            />
                                            <div className="pointer-events-none w-11 h-11 rounded-xl bg-orange-100/80 flex items-center justify-center text-[#D25026] mb-3">
                                                {uploading ? <Loader2 size={22} className="animate-spin" /> : <UploadCloud size={22} />}
                                            </div>
                                            <p className="pointer-events-none text-xs font-bold text-slate-800">
                                                {uploading ? "Mengunggah file revisi..." : "Klik atau tarik file revisi layout ke sini"}
                                            </p>
                                            <p className="pointer-events-none text-xs text-slate-500 mt-1">
                                                Format PNG, JPG, JPEG, atau PDF (Maks. 10MB)
                                            </p>
                                        </label>
                                    </div>
                                </div>
                            ) : (
                                <FilePreviewBox url={layoutFullUrl} label="Layout" />
                            )}

                            {order.status === "LAYOUT" && order.layoutStatus === "SENT" && (
                                <div className="flex justify-end pt-1">
                                    <button
                                        type="button"
                                        onClick={onCancelLayout}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold border border-red-200 transition-colors min-h-[44px] cursor-pointer"
                                    >
                                        <RotateCcw size={14} />
                                        <span>Batalkan Kirim Layout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : order.status === "LAYOUT" &&
                        (order.layoutStatus === "PENDING" || order.layoutStatus === "REVISI" || !order.layoutStatus) ? (
                        <label
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                const file = e.dataTransfer.files?.[0];
                                if (file) onUploadLayout(file);
                            }}
                            className={cn(
                                "flex flex-col items-center justify-center p-10 rounded-2xl border-2 border-dashed transition-colors cursor-pointer text-center",
                                isDragging
                                    ? "border-[#D25026] bg-orange-50/60"
                                    : "border-slate-300 bg-slate-50 hover:border-[#D25026] hover:bg-orange-50/20"
                            )}
                        >
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={onUploadLayout}
                                disabled={uploading}
                                className="hidden"
                            />
                            <div className="pointer-events-none w-12 h-12 rounded-2xl bg-orange-100/80 flex items-center justify-center text-[#D25026] mb-3">
                                {uploading ? <Loader2 size={24} className="animate-spin" /> : <UploadCloud size={24} />}
                            </div>
                            <p className="pointer-events-none text-sm font-bold text-slate-800">
                                {uploading ? "Sedang mengunggah file layout..." : "Klik atau tarik file ke sini untuk mengunggah Layout Pola Cetak"}
                            </p>
                            <p className="pointer-events-none text-xs text-slate-500 mt-1">
                                Format PNG, JPG, JPEG, atau PDF (Maks. 10MB)
                            </p>
                        </label>
                    ) : (
                        <div className="w-full py-8 bg-slate-50 rounded-2xl flex items-center justify-center border border-dashed border-slate-200">
                            <p className="text-xs font-semibold text-slate-400">
                                Belum ada file layout yang diunggah
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
