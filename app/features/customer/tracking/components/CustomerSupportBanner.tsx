import { MessageCircle, Truck } from "lucide-react";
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
            <div className="bg-[#120E1E] border border-purple-400/30 p-6 rounded-3xl text-white space-y-4">
                <div className="w-full min-w-0">
                    <h4 className="text-base font-black uppercase italic tracking-tight mb-1.5 text-[#B4F000]">
                        Butuh Bantuan?
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        Jika Anda memiliki pertanyaan mengenai status pesanan Anda, silakan hubungi tim dukungan kami melalui WhatsApp.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleOpenSupport}
                    className="w-full min-h-12 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 py-3.5 rounded-xl text-sm font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer"
                >
                    <MessageCircle size={16} />
                    Hubungi Support (+62 858-9272-0034)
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
