import { Image as ImageIcon, FileText, Eye } from "lucide-react";
import { UPLOADS_URL } from "~/api/client";
import type { MonitoringOrder } from "~/types";

interface LayoutProgressSectionProps {
    order: MonitoringOrder;
    handleApproveLayout?: (id: number) => Promise<void>;
    handleRevisiLayout?: (id: number, feedback: string) => Promise<void>;
    variant?: "desktop" | "mobile";
}

export function LayoutProgressSection({
    order,
    variant = "desktop"
}: LayoutProgressSectionProps) {
    const isMobile = variant === "mobile";
    if (order.status !== "LAYOUT" && !order.layoutUrl) return null;

    const layoutFullUrl = order.layoutUrl
        ? (order.layoutUrl.startsWith("http")
            ? order.layoutUrl
            : `${UPLOADS_URL}${order.layoutUrl.startsWith("/") ? "" : "/"}${order.layoutUrl}`)
        : null;

    return (
        <div className="space-y-3">
            <h3 className={isMobile ? "text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2" : "text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-3 italic"}>
                <div className="w-8 h-8 bg-white rounded-xl shadow-xs flex items-center justify-center border border-slate-100 shrink-0">
                    <ImageIcon className="text-[#D25026]" size={16} />
                </div>
                <span>Layout Pola Cetak {order.designer && order.designer !== "Belum Ada" ? `(${order.designer})` : ""}</span>
            </h3>

            <div className={`bg-white rounded-2xl border border-slate-200/80 ${isMobile ? "p-4" : "p-6 rounded-[2rem]"}`}>
                {layoutFullUrl ? (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-500">Status Layout</span>
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg text-xs font-bold">
                                Tersedia di Tracking
                            </span>
                        </div>

                        <div className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 flex items-center justify-center">
                            {layoutFullUrl.toLowerCase().endsWith(".pdf") ? (
                                <div className="w-full h-40 bg-red-50 flex flex-col items-center justify-center rounded-xl p-4">
                                    <FileText className="w-10 h-10 text-red-500 mb-2" />
                                    <a
                                        href={layoutFullUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs font-bold text-red-600 hover:text-red-700 underline flex items-center gap-1.5 min-h-[44px]"
                                    >
                                        <Eye size={14} /> Buka Layout Pola (PDF)
                                    </a>
                                </div>
                            ) : (
                                <a href={layoutFullUrl} target="_blank" rel="noreferrer" className="block w-full">
                                    <img
                                        src={layoutFullUrl}
                                        alt="Layout Pola Cetak"
                                        className={`w-full h-auto object-contain mx-auto rounded-lg ${isMobile ? "max-h-[240px]" : "max-h-[360px]"}`}
                                    />
                                </a>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="w-full py-6 bg-slate-50 rounded-xl flex items-center justify-center border border-dashed border-slate-200 p-4 text-center">
                        <p className="text-xs font-medium text-slate-500">
                            Tim desain belum mengunggah layout pola cetak
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
