import { Info } from "lucide-react";
import type { BuatPesananProduct } from "~/types/buatPesanan";

interface MaterialStockAlertProps {
    activeProduct: BuatPesananProduct | null;
    isOverLimit: boolean;
    totalRequiredKg: number;
    availableKg: number;
    playerCount: number;
    variant?: "desktop" | "mobile";
}

export function MaterialStockAlert({
    activeProduct,
    variant = "desktop"
}: MaterialStockAlertProps) {
    if (!activeProduct) return null;

    const isOut = activeProduct.status === "Habis";
    const isLow = activeProduct.status === "Menipis" || activeProduct.status === "Tipis";

    if (!isOut && !isLow) return null;

    if (variant === "mobile") {
        return (
            <div className="space-y-3 mb-4">
                {isOut && (
                    <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-[#D25026] shrink-0 mt-0.5" />
                        <div className="text-[10px] font-bold uppercase tracking-tight text-[#B34320] leading-relaxed">
                            Pemberitahuan: Bahan jersey "{activeProduct.title}" berstatus Habis di gudang. Anda tetap dapat melanjutkan pembuatan pesanan ini.
                        </div>
                    </div>
                )}
                {isLow && (
                    <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div className="text-[10px] font-bold uppercase tracking-tight text-amber-800 leading-relaxed">
                            Pemberitahuan: Ketersediaan bahan "{activeProduct.title}" saat ini berstatus Tipis / Menipis di gudang.
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-4 mb-6">
            {isOut && (
                <div className="bg-orange-50 border border-orange-200 p-5 rounded-2xl flex items-start gap-3">
                    <Info className="w-5 h-5 text-[#D25026] shrink-0 mt-0.5" />
                    <div className="text-xs font-bold uppercase tracking-tight text-[#B34320]">
                        Pemberitahuan: Bahan jersey "{activeProduct.title}" berstatus Habis di gudang. Anda tetap dapat melanjutkan pembuatan pesanan ini.
                    </div>
                </div>
            )}
            {isLow && (
                <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs font-bold uppercase tracking-tight text-amber-800">
                        Pemberitahuan: Ketersediaan bahan "{activeProduct.title}" saat ini berstatus Tipis / Menipis di gudang.
                    </div>
                </div>
            )}
        </div>
    );
}
