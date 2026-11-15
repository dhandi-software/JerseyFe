import { useState } from "react";
import { ChevronLeft, Copy, Check, Printer, Loader2, Clock, Package } from "lucide-react";
import { cn } from "~/lib/utils";
import type { DesainOrderItem } from "~/types";

interface DesainDetailHeaderProps {
    order: DesainOrderItem;
    onBack: () => void;
    isPrinting: boolean;
    onPrintInvoice: () => Promise<void>;
    getStatusStyle: (status: string) => string;
    variant?: "desktop" | "mobile";
}

export function DesainDetailHeader({
    order,
    onBack,
    isPrinting,
    onPrintInvoice,
    getStatusStyle,
    variant = "desktop",
}: DesainDetailHeaderProps) {
    const isMobile = variant === "mobile";
    const [copiedId, setCopiedId] = useState(false);

    const handleCopyId = async () => {
        try {
            await navigator.clipboard.writeText(order.id);
        } catch {
            const textArea = document.createElement("textarea");
            textArea.value = order.id;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand("copy");
            document.body.removeChild(textArea);
        }
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2000);
    };

    if (isMobile) {
        return (
            <div className="bg-white px-5 pt-4 pb-5 border-b border-slate-200 sticky top-0 z-40">
                <div className="flex items-center justify-between gap-2 mb-3">
                    <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors font-bold text-xs min-h-[44px] pr-3 cursor-pointer"
                    >
                        <ChevronLeft size={16} />
                        Kembali ke Daftar
                    </button>

                    <button
                        type="button"
                        onClick={onPrintInvoice}
                        disabled={isPrinting}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold tracking-wide transition-colors disabled:opacity-50 min-h-[44px] cursor-pointer"
                    >
                        {isPrinting ? <Loader2 size={14} className="animate-spin" /> : <Printer size={14} />}
                        <span>Cetak Invoice</span>
                    </button>
                </div>

                <div className="space-y-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span
                            className={cn(
                                "px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wider border uppercase",
                                getStatusStyle(order.status)
                            )}
                        >
                            {order.status}
                        </span>
                        {order.queueNumber && (
                            <span className="bg-orange-50 text-[#D25026] px-2.5 py-1 rounded-lg text-[11px] font-bold border border-orange-200">
                                Antrean #{order.queueNumber}
                            </span>
                        )}
                        {order.status === "DESAIN" && (
                            order.isWorking ? (
                                <span className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-800 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-purple-200">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                                    Sedang Dikerjakan
                                </span>
                            ) : (
                                <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-slate-200">
                                    Belum Mulai Kerja
                                </span>
                            )
                        )}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        <h1 className="text-lg font-black uppercase tracking-tight text-slate-900">
                            Pesanan {order.customer}
                        </h1>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                                {order.id}
                            </span>
                            <button
                                type="button"
                                onClick={handleCopyId}
                                className={cn(
                                    "p-2 rounded-lg border transition-colors cursor-pointer",
                                    copiedId
                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                                )}
                                title={copiedId ? "ID Tersalin" : "Salin ID Pesanan"}
                            >
                                {copiedId ? <Check size={13} /> : <Copy size={13} />}
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 font-medium pt-0.5">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                            <Package size={13} className="text-[#D25026]" />
                            {order.product} ({order.qty} Unit)
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                            <Clock size={12} />
                            {order.dateTime}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 border-b border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                        className={cn(
                            "px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-wider border uppercase",
                            getStatusStyle(order.status)
                        )}
                    >
                        {order.status}
                    </span>

                    {order.queueNumber && (
                        <span className="bg-orange-50 text-[#D25026] px-3.5 py-1.5 rounded-xl text-xs font-bold border border-orange-200">
                            Antrean #{order.queueNumber}
                        </span>
                    )}

                    {order.status === "DESAIN" && (
                        order.isWorking ? (
                            <span className="inline-flex items-center gap-2 bg-purple-50 text-purple-800 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-purple-200">
                                <span className="w-2 h-2 rounded-full bg-purple-600" />
                                Sedang Dikerjakan
                            </span>
                        ) : (
                            <span className="bg-slate-100 text-slate-600 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-slate-200">
                                Belum Mulai Kerja
                            </span>
                        )
                    )}

                    <div className="flex items-center gap-1.5 pl-1">
                        <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
                            ID: {order.id}
                        </span>
                        <button
                            type="button"
                            onClick={handleCopyId}
                            className={cn(
                                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer",
                                copiedId
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                            )}
                            title={copiedId ? "Tersalin ke clipboard" : "Salin ID Pesanan"}
                        >
                            {copiedId ? (
                                <>
                                    <Check size={13} className="text-emerald-600" />
                                    <span>Tersalin</span>
                                </>
                            ) : (
                                <>
                                    <Copy size={13} />
                                    <span>Salin ID</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onPrintInvoice}
                    disabled={isPrinting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs transition-colors disabled:opacity-50 min-h-[44px] cursor-pointer"
                >
                    {isPrinting ? <Loader2 size={15} className="animate-spin" /> : <Printer size={15} />}
                    <span>Cetak Invoice PDF</span>
                </button>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-slate-900">
                        Pesanan {order.customer}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-600 font-medium">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                            <Package size={15} className="text-[#D25026]" />
                            {order.product} · {order.qty} Unit
                        </span>
                        <span className="text-slate-300">|</span>
                        <span className="inline-flex items-center gap-1.5 text-slate-500 text-xs">
                            <Clock size={14} className="text-slate-400" />
                            Dibuat pada {order.dateTime}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
