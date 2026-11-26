import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
    ShoppingCart,
    PlayCircle,
    Shirt,
    ShieldCheck,
    Palette,
    Clock,
    Tag,
    Layers,
    Search,
    ArrowRight,
} from "lucide-react";
import type { HomeHeroSectionProps } from "~/types";

const VALUE_PILLARS = [
    { icon: Layers, label: "Bahan Premium" },
    { icon: ShieldCheck, label: "Kualitas Terbaik" },
    { icon: Palette, label: "Custom Desain Bebas" },
    { icon: Clock, label: "Produksi Cepat" },
    { icon: Tag, label: "Harga Kompetitif" },
];

export function HomeHeroBannerSection({
    companyProfile,
    totalProducts,
    variant = "desktop",
    onScrollToCatalog,
    onScrollToAbout,
}: HomeHeroSectionProps) {
    const isMobile = variant === "mobile";
    const navigate = useNavigate();
    const [trackingId, setTrackingId] = useState("");

    const handleQuickTrack = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = trackingId.trim().toUpperCase();
        if (trimmed) {
            navigate(`/tracking?id=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/tracking");
        }
    };

    return (
        <section
            aria-label="Hero FCSV Apparel Indonesia"
            className="w-full"
        >
            {/* Full-bleed edge-to-edge Hero Banner — unified container with seamless blend */}
            <div className="relative w-full overflow-hidden bg-[#0A0812] border-b border-white/10">
                <img
                    src="/images/banner_fcsv.png"
                    alt="Koleksi Custom Jersey FCSV Apparel Indonesia"
                    className={
                        isMobile
                            ? "w-full h-auto object-cover object-top select-none"
                            : "absolute inset-0 w-full h-full object-cover object-right-top select-none"
                    }
                />

                {!isMobile && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0812]/92 via-[#0A0812]/60 via-48% to-transparent"
                    />
                )}

                <div
                    className={
                        isMobile
                                ? "relative z-10 px-4 py-6 space-y-5 bg-gradient-to-b from-[#0D0917] to-[#120D20]"
                                : "relative z-10 w-full px-6 lg:px-10 py-14 lg:py-20 min-h-[580px] lg:min-h-[650px] flex items-center"
                    }
                >
                        <div className="max-w-[780px] space-y-6">
                            <div className="inline-flex items-center gap-3.5 rounded-2xl border border-purple-400/35 bg-[#1B1330]/90 px-4 py-2 text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-purple-100">
                                <img
                                    src="/images/FCSV.png"
                                    alt="Logo FCSV Apparel Indonesia"
                                    className="h-9 sm:h-11 w-auto object-contain shrink-0"
                                />
                                <span
                                    aria-hidden="true"
                                    className="h-6 w-px bg-white/15"
                                />
                                <span>FCSV APPAREL INDONESIA</span>
                            </div>

                            <h1
                                className={
                                    isMobile
                                        ? "text-3xl sm:text-4xl font-black uppercase italic leading-[1.08] tracking-tight text-white"
                                        : "text-4xl lg:text-[58px] xl:text-[68px] font-black uppercase italic leading-[1.04] tracking-tight text-white"
                                }
                            >
                                KONVEKSI CUSTOM JERSEY &amp; KATALOG BAHAN{" "}
                                <span className="text-[#B4F000]">OLAHRAGA</span>
                            </h1>

                            <p className="text-base sm:text-lg lg:text-[21px] text-slate-200 leading-relaxed max-w-[640px]">
                                Wujudkan jersey impianmu dengan kualitas premium,
                                bahan terbaik, dan hasil printing tajam hanya di
                                FCSV!
                            </p>

                            <div
                                className={
                                    isMobile
                                        ? "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                                        : "flex flex-wrap items-center gap-3.5 pt-1"
                                }
                            >
                                <button
                                    type="button"
                                    onClick={onScrollToCatalog}
                                    className="min-h-[56px] px-7 rounded-full bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-base lg:text-lg font-extrabold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0812]"
                                >
                                    <ShoppingCart className="w-5 h-5 lg:w-6 lg:h-6 shrink-0" />
                                    <span>
                                        Lihat Katalog Bahan ({totalProducts})
                                    </span>
                                </button>

                                <Link
                                    to={companyProfile.leftCard.primaryCtaHref}
                                    className="min-h-[56px] px-7 rounded-full border border-purple-400/50 bg-purple-600/25 hover:bg-purple-600/40 text-white text-base lg:text-lg font-bold inline-flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                >
                                    <Shirt className="w-5 h-5 lg:w-6 lg:h-6 shrink-0 text-[#B4F000]" />
                                    <span>
                                        {companyProfile.leftCard.primaryCtaLabel}
                                    </span>
                                </Link>

                                <button
                                    type="button"
                                    onClick={onScrollToAbout}
                                    className={
                                        isMobile
                                            ? "sm:col-span-2 min-h-[52px] px-6 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 text-slate-100 text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                            : "min-h-[56px] px-6 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 text-slate-100 text-base lg:text-lg font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                    }
                                >
                                    <PlayCircle className="w-5 h-5 lg:w-6 lg:h-6 shrink-0 text-slate-200" />
                                    <span>Profil &amp; Komitmen Kami</span>
                                </button>
                            </div>

                                {/* Quick Order Tracking Search Bar — directly below Profil button */}
                        <form
                                onSubmit={handleQuickTrack}
                                className="w-full max-w-[600px] pt-2"
                            >
                            <label
                                    htmlFor={`hero-tracking-input-${variant}`}
                                    className="block text-sm sm:text-base font-bold text-slate-200 mb-2"
                                >
                        Sudah pesan? Lacak progres pesanan Anda di sini:
                    </label>
                    <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-[#120E1E]/95 backdrop-blur-md p-2 shadow-xl focus-within:border-[#B4F000] focus-within:ring-2 focus-within:ring-[#B4F000]/30 transition-all">
                        <Search className="w-5 h-5 sm:w-6 sm:h-6 text-[#B4F000] ml-2.5 shrink-0" />
                        <input
                            id={`hero-tracking-input-${variant}`}
                            type="text"
                            value={trackingId}
                            onChange={(e) =>
                                setTrackingId(
                                    e.target.value.toUpperCase(),
                                )
                            }
                            placeholder="Masukkan ID Tracking (Contoh: JK-XXXXXX)"
                            className="flex-1 min-w-0 bg-transparent border-none text-white text-sm sm:text-base font-bold placeholder:text-slate-400 placeholder:font-medium focus:outline-none focus:ring-0 px-1.5 uppercase tracking-wider"
                        />
                        <button
                            type="submit"
                            className="min-h-[48px] px-5 sm:px-7 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            <span>Lacak</span>
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
            </div >

        {/* 5 Value Pillars Bar full width */ }
        < div className = "w-full px-4 md:px-6 lg:px-10 -mt-6 relative z-20" >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 rounded-2xl border border-white/15 bg-[#120E1E]/95 backdrop-blur-sm px-5 py-5 shadow-xl">
                {VALUE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                        <div
                            key={pillar.label}
                            className="flex items-center gap-3.5 px-2 py-1"
                        >
                            <div className="flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/15 text-[#B4F000]">
                                <Icon className="h-6 w-6 lg:h-7 lg:w-7" />
                            </div>
                            <span className="text-base lg:text-lg font-bold text-slate-100 leading-tight">
                                {pillar.label}
                            </span>
                        </div>
                    );
                })}
            </div>
            </div >
        </section >
    );
}
