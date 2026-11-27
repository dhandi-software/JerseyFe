import { useState } from "react";
import { Check, Copy, Printer, Loader2, Shirt, Truck } from "lucide-react";
import { cn } from "~/lib/utils";
import { resolveCustomerUploadUrl } from "~/hooks";
import type { CustomerOrderStepperProps, CustomerTrackedOrder, TrackingStage } from "~/types";

function getMissingDeliverableBadge(
    stageId: string,
    order: CustomerTrackedOrder,
    currentStageIndex: number,
    stages: TrackingStage[]
): string | null {
    if (!order) return null;
    const stageIdx = stages.findIndex((s) => s.id === stageId);
    if (stageIdx === -1) return null;

    // Only flag missing deliverables if the order has reached or progressed past this stage
    if (currentStageIndex < stageIdx) return null;

    if (stageId === "DESAIN" && (!order.mockupUrl || !order.mockupUrl.trim())) {
        return "Belum di-upload";
    }
    if (stageId === "LAYOUT" && (!order.layoutUrl || !order.layoutUrl.trim())) {
        return "Belum di-upload";
    }
    return null;
}

export function CustomerOrderStepper({
    order,
    stages,
    currentStageIndex,
    displayStatus,
    variant = "desktop",
    mobileHeaderMode = "orderId",
    children,
}: CustomerOrderStepperProps) {
    const [copied, setCopied] = useState(false);

    const handleCopyOrderId = async () => {
        if (!order?.orderId || typeof navigator === "undefined") return;
        try {
            await navigator.clipboard.writeText(order.orderId);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable on non-HTTPS context
        }
    };

    if (variant === "mobile") {
        const previewImage = order.mockupUrl || order.designUrl;
        const resolvedThumb = previewImage && !previewImage.toLowerCase().endsWith(".pdf")
            ? resolveCustomerUploadUrl(previewImage)
            : null;
        const totalQty = order.details?.length || 0;
        const productTitle = order.details?.[0]?.productTitle || "Custom Jersey FCSV";

        return (
            <div className="space-y-3.5">
                <div className="bg-[#14141B] p-4 rounded-2xl border border-white/10 flex items-center gap-3.5">
                    <div className="w-16 h-16 rounded-xl bg-[#0B0B0F] border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                        {resolvedThumb ? (
                            <img
                                src={resolvedThumb}
                                alt={productTitle}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <Shirt className="w-7 h-7 text-slate-400" />
                        )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[11px] font-semibold text-slate-400 font-mono truncate">
                            Pesanan #{order.orderId}
                        </p>
                        <h2 className="text-base font-bold text-white leading-snug truncate">
                            {mobileHeaderMode === "productTitle" ? productTitle : productTitle}
                        </h2>
                        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                            <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-slate-200 text-[11px] font-semibold">
                                {totalQty} Item
                            </span>
                            {order.queueNumber && (
                                <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-slate-200 text-[11px] font-semibold">
                                    {order.queueNumber}
                                </span>
                            )}
                            <span className="px-2.5 py-0.5 rounded-md bg-[#B4F000] text-slate-950 text-[11px] font-extrabold">
                                {displayStatus}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#14141B] px-3.5 py-4 rounded-2xl border border-white/10">
                    <div className="overflow-x-auto scrollbar-hide">
                        <div className="flex items-start justify-between min-w-[300px] gap-1">
                            {stages.map((stage, idx) => {
                                const isCompleted = idx < currentStageIndex;
                                const isActive = idx === currentStageIndex;
                                const Icon = stage.icon;

                                return (
                                    <div key={stage.id} className="flex-1 flex flex-col items-center relative min-w-[54px]">
                                        {idx !== stages.length - 1 && (
                                            <div
                                                className={cn(
                                                    "absolute top-4 left-1/2 w-full h-[2px] z-0",
                                                    idx < currentStageIndex ? "bg-[#B4F000]" : "bg-white/10"
                                                )}
                                            />
                                        )}
                                        <div
                                            className={cn(
                                                "relative z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                                                isActive
                                                    ? "bg-[#B4F000] text-slate-950"
                                                    : isCompleted
                                                        ? "bg-[#B4F000]/20 text-[#B4F000] border border-[#B4F000]/50"
                                                        : "bg-[#1E1E28] text-slate-500 border border-white/10"
                                            )}
                                        >
                                            {isCompleted ? <Check size={14} strokeWidth={3} /> : <Icon size={14} />}
                                        </div>
                                        <span
                                            className={cn(
                                                "mt-2 text-[10px] text-center leading-tight font-semibold px-0.5",
                                                isActive
                                                    ? "text-[#B4F000] font-bold"
                                                    : isCompleted
                                                        ? "text-white"
                                                        : "text-slate-500"
                                            )}
                                        >
                                            {stage.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="bg-[#14141B] px-4 py-3.5 rounded-2xl border border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-slate-200">
                            <Truck size={18} />
                        </div>
                        <div className="min-w-0 flex-1 grid grid-cols-2 gap-2.5">
                            <div className="min-w-0">
                                <p className="text-[10px] text-slate-400 font-medium">Pengiriman</p>
                                <p className="text-xs font-bold text-white truncate">
                                    {order.shippingMethod === "COD" ? "COD" : "Ambil di Toko"}
                                </p>
                            </div>
                            <div className="min-w-0 border-l border-white/10 pl-2.5">
                                <p className="text-[10px] text-slate-400 font-medium">ID Pesanan</p>
                                <p className="text-xs font-bold font-mono text-white truncate">
                                    {order.orderId}
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleCopyOrderId}
                        className="shrink-0 min-h-[36px] px-3 rounded-lg border border-white/15 bg-white/5 active:bg-white/10 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                        {copied ? <Check size={13} className="text-[#B4F000]" /> : <Copy size={13} />}
                        <span>{copied ? "Tersalin" : "Salin"}</span>
                    </button>
                </div>

                <div className="bg-[#14141B] p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center justify-between gap-2 mb-4">
                        <h3 className="text-sm font-bold text-white">Detail Progres Produksi</h3>
                        <span className="text-xs font-semibold text-slate-400">
                            Tahap {Math.min(currentStageIndex + 1, stages.length)}/{stages.length}
                        </span>
                    </div>

                    <div className="space-y-1">
                        {stages.map((stage, idx) => {
                            const isCompleted = idx < currentStageIndex;
                            const isActive = idx === currentStageIndex;
                            const Icon = stage.icon;
                            const missingLabel = getMissingDeliverableBadge(stage.id, order, currentStageIndex, stages);

                            return (
                                <div key={stage.id} className="flex gap-3.5">
                                    <div className="flex flex-col items-center">
                                        <div
                                            className={cn(
                                                "w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors",
                                                isActive
                                                    ? "bg-[#B4F000] text-slate-950"
                                                    : isCompleted
                                                        ? "bg-[#B4F000]/15 text-[#B4F000] border border-[#B4F000]/40"
                                                        : "bg-[#1E1E28] text-slate-500 border border-white/10"
                                            )}
                                        >
                                            {isCompleted ? <Check size={15} strokeWidth={2.5} /> : <Icon size={15} />}
                                        </div>
                                        {idx !== stages.length - 1 && (
                                            <div
                                                className={cn(
                                                    "w-[2px] h-7 my-1 rounded-full",
                                                    isCompleted ? "bg-[#B4F000]/40" : "bg-white/10"
                                                )}
                                            />
                                        )}
                                    </div>
                                    <div className="pt-0.5 pb-2 min-w-0 flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <p
                                                className={cn(
                                                    "text-sm font-bold leading-tight",
                                                    isActive
                                                        ? "text-[#B4F000]"
                                                        : isCompleted
                                                            ? "text-white"
                                                            : "text-slate-400"
                                                )}
                                            >
                                                {stage.label}
                                            </p>
                                            {missingLabel && (
                                                <span
                                                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/5 text-slate-300 border border-white/10"
                                                    title={`Foto ${stage.label} Belum Di-upload`}
                                                >
                                                    {missingLabel}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                                            {stage.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {children}
                </div>
            </div>
        );
    }

    const progressWidth =
        stages.length > 1 ? `${(currentStageIndex / (stages.length - 1)) * 100}%` : "0%";

    return (
        <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
            <div className="flex justify-between items-start mb-16">
                <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 italic">
                        Order Identity
                    </p>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-black text-slate-900 font-mono tracking-tighter">
                            {order.orderId}
                        </h2>
                        {order.queueNumber && (
                            <span className="bg-[#D25026]/10 text-[#D25026] px-3.5 py-1.5 rounded-xl text-sm font-black italic border border-[#D25026]/20">
                                No. Antrean: {order.queueNumber}
                            </span>
                        )}
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 italic">
                        Current Status
                    </p>
                    <div className="flex items-center gap-2.5 justify-end">
                        <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                        <p className="text-2xl font-black text-[#D25026] uppercase italic">
                            {displayStatus}
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative">
                <div className="absolute top-8 left-0 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#D25026] transition-all duration-1000 ease-out"
                        style={{ width: progressWidth }}
                    />
                </div>

                <div className="relative flex justify-between">
                    {stages.map((stage, idx) => {
                        const isCompleted = idx <= currentStageIndex;
                        const isActive = idx === currentStageIndex;
                        const Icon = stage.icon;

                        return (
                            <div key={stage.id} className="flex flex-col items-center group w-44 text-center">
                                <div
                                    className={cn(
                                        "w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 relative z-10 border-4",
                                        isCompleted
                                            ? "bg-[#D25026] border-white text-slate-900 shadow-xl shadow-[#D25026]/30"
                                            : "bg-white border-slate-100 text-slate-300"
                                    )}
                                >
                                    <Icon size={24} className={cn(isActive && "animate-bounce")} />
                                </div>
                                <div className="mt-4 space-y-1">
                                    <p
                                        className={cn(
                                            "text-sm font-black uppercase tracking-wider italic",
                                            isCompleted ? "text-slate-900" : "text-slate-400"
                                        )}
                                    >
                                        {stage.label}
                                    </p>
                                    {getMissingDeliverableBadge(stage.id, order, currentStageIndex, stages) && (
                                        <div className="pt-0.5">
                                            <span 
                                                className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-100 text-red-700 border border-red-200 shadow-2xs"
                                                title={`Foto ${stage.label} Belum Di-upload`}
                                            >
                                                Belum di-upload
                                            </span>
                                        </div>
                                    )}
                                    <p className="text-xs font-medium text-slate-500 leading-snug">
                                        {stage.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {children}
        </div>
    );
}
