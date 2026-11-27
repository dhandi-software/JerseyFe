import { MessageCircle, Truck, Headphones, ChevronRight } from "lucide-react";
import { useCustomerSupportBanner } from "~/hooks";
import type { CustomerSupportBannerProps } from "~/types";

export function CustomerSupportBanner({
    orderId,
    variant = "desktop",
}: CustomerSupportBannerProps) {
    const { handleOpenSupport } = useCustomerSupportBanner(orderId);
    const isMobile = variant === "mobile";

    if (isMobile) {
        return (
            <div className="bg-[#14141B] border border-white/10 p-4 rounded-2xl text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#B4F000]">
                    <Headphones size={18} />
                </div>
                <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-white leading-tight">
                        Butuh Bantuan?
                    </h4>
                    <p className="text-xs text-slate-400 leading-snug mt-0.5">
                        Hubungi admin jika ada kendala pesanan.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleOpenSupport}
                    className="shrink-0 min-h-[40px] px-3.5 rounded-xl border border-white/15 bg-white/5 active:bg-white/10 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                    <span>Hubungi</span>
                    <ChevronRight size={14} />
                </button>
            </div>
        );
    }

    return (
        <div className="w-full bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] border border-purple-400/30 p-8 md:p-10 rounded-3xl text-white relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="relative z-10 flex-1 min-w-0">
                <h3 className="text-base font-black uppercase tracking-widest text-[#B4F000] mb-2 italic">
                    Butuh Bantuan?
                </h3>
                <p className="text-base text-slate-200 leading-relaxed">
                    Jika Anda memiliki pertanyaan mengenai status pesanan Anda, silakan hubungi tim dukungan kami melalui chat atau WhatsApp.
                </p>
            </div>
            <div className="relative z-10 shrink-0">
                <button
                    type="button"
                    onClick={handleOpenSupport}
                    className="bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 px-8 py-4 min-h-12 rounded-2xl text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
                >
                    <MessageCircle size={18} />
                    Hubungi Admin
                </button>
            </div>
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
                <Truck size={180} />
            </div>
        </div>
    );
}
