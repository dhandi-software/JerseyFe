import { Package, CheckCircle2, AlertTriangle, Wallet } from "lucide-react";
import { cn } from "~/lib/utils";
import type { BahanStatsGridProps } from "~/types/bahanBaju";

export function BahanStatsGrid({ metrics, compact = false }: BahanStatsGridProps) {
    const formattedValue = new Intl.NumberFormat("id-ID").format(
        metrics.totalPurchaseValue,
    );

    const cards = [
        {
            key: "total",
            label: "Total Bahan Baku",
            value: `${metrics.totalItems} Item`,
            subtext:
                metrics.outOfStockCount > 0
                    ? `${metrics.outOfStockCount} bahan habis`
                    : "Semua jenis tercatat",
            icon: Package,
            surfaceClass: "bg-[#F3F8FF] border-blue-100/90",
            iconWrapClass: "bg-blue-600 text-white",
            watermarkClass: "text-blue-200/60",
            subtextClass: "text-blue-700",
        },
        {
            key: "available",
            label: "Stok Aman",
            value: `${metrics.availableCount} Item`,
            subtext: "Siap untuk produksi",
            icon: CheckCircle2,
            surfaceClass: "bg-[#F1FBF5] border-emerald-100/90",
            iconWrapClass: "bg-emerald-500 text-white",
            watermarkClass: "text-emerald-200/60",
            subtextClass: "text-emerald-700",
        },
        {
            key: "low",
            label: "Stok Menipis",
            value: `${metrics.lowStockCount} Item`,
            subtext:
                metrics.lowStockCount > 0
                    ? "Perlu segera restock"
                    : "Tidak ada stok menipis",
            icon: AlertTriangle,
            surfaceClass: "bg-[#FFF8EF] border-amber-100/90",
            iconWrapClass: "bg-amber-500 text-white",
            watermarkClass: "text-amber-200/60",
            subtextClass: "text-amber-700",
        },
        {
            key: "value",
            label: "Total Nilai Stok",
            value: `Rp ${formattedValue}`,
            subtext: "Akumulasi harga beli",
            icon: Wallet,
            surfaceClass: "bg-[#F6F4FF] border-indigo-100/90",
            iconWrapClass: "bg-indigo-600 text-white",
            watermarkClass: "text-indigo-200/60",
            subtextClass: "text-indigo-700",
        },
    ];

    return (
        <div
            className={cn(
                "grid gap-4",
                compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
            )}
        >
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <div
                        key={card.key}
                        className={cn(
                            "relative overflow-hidden rounded-2xl border p-5 transition-colors",
                            card.surfaceClass,
                        )}
                    >
                        <Icon
                            aria-hidden="true"
                            className={cn(
                                "pointer-events-none absolute -right-3 -bottom-3 h-20 w-20",
                                card.watermarkClass,
                            )}
                        />
                        <div className="relative z-10 flex items-center gap-3.5">
                            <div
                                className={cn(
                                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs",
                                    card.iconWrapClass,
                                )}
                            >
                                <Icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-slate-600 truncate">
                                    {card.label}
                                </p>
                                <p
                                    className={cn(
                                        "mt-0.5 font-extrabold tracking-tight text-slate-900 truncate",
                                        compact ? "text-base" : "text-xl",
                                    )}
                                    title={card.value}
                                >
                                    {card.value}
                                </p>
                                <p
                                    className={cn(
                                        "mt-0.5 text-[11px] font-semibold truncate",
                                        card.subtextClass,
                                    )}
                                >
                                    {card.subtext}
                                </p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
