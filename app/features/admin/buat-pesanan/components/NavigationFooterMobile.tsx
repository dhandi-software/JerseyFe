import { Loader2 } from "lucide-react";
import { Button } from "~/components/ui/button";
import { formatRupiah } from "../utils";

interface NavigationFooterMobileProps {
    step: number;
    paymentType: "FULL" | "DP";
    effectiveRemainingAmount: number;
    effectivePaidAmount: number;
    totalCalculated: number;
    isUploading: boolean;
    uploadProgress: number;
    onBack: () => void;
    onNext: () => void;
}

export function NavigationFooterMobile({
    step,
    paymentType,
    effectiveRemainingAmount,
    effectivePaidAmount,
    totalCalculated,
    isUploading,
    uploadProgress,
    onBack,
    onNext
}: NavigationFooterMobileProps) {
    return (
        <div className="bg-white border-t border-slate-200 px-4 py-3 fixed bottom-16 inset-x-0 md:sticky md:bottom-0 z-30 shadow-[0_-4px_12px_rgba(15,23,42,0.06)]">
            <div className="flex justify-between items-center mb-3 gap-2">
                <div className="min-w-0">
                    <span className="text-xs font-semibold text-slate-500 block">
                        {paymentType === "DP" ? "Total Tagihan (DP)" : "Total Tagihan"}
                    </span>
                    {paymentType === "DP" && (
                        <span className="text-xs font-bold text-rose-600 block">
                            Sisa: {formatRupiah(effectiveRemainingAmount)}
                        </span>
                    )}
                </div>
                <div className="text-right shrink-0">
                    <span className="text-lg font-bold tracking-tight text-[#D25026]">
                        {formatRupiah(totalCalculated)}
                    </span>
                    {paymentType === "DP" && (
                        <span className="text-xs text-slate-500 font-semibold block">
                            DP: {formatRupiah(effectivePaidAmount)}
                        </span>
                    )}
                </div>
            </div>
            
            <div className="flex gap-2.5">
                <Button 
                    variant="outline" 
                    type="button"
                    onClick={onBack}
                    className="flex-1 min-h-[48px] rounded-xl border-slate-200 text-xs font-bold cursor-pointer"
                >
                    {step === 1 ? "Batal" : "Kembali"}
                </Button>
                <Button 
                    type="button"
                    onClick={onNext}
                    disabled={isUploading}
                    className="flex-[2] min-h-[48px] rounded-xl bg-[#D25026] hover:bg-[#B34320] text-white text-xs font-bold cursor-pointer"
                >
                    {isUploading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        step === 2 ? "Simpan Pesanan" : "Lanjut"
                    )}
                </Button>
            </div>

            {isUploading && (
                <div className="mt-4 h-1 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-[#D25026] transition-all duration-300" 
                        style={{ width: `${uploadProgress}%` }} 
                    />
                </div>
            )}
        </div>
    );
}
