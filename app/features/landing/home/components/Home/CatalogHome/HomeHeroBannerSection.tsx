import { Link } from "react-router";
import { Compass, Info, Shirt } from "lucide-react";
import type { HomeHeroSectionProps } from "~/types";

export function HomeHeroBannerSection({
    companyProfile,
    totalProducts,
    variant = "desktop",
    onScrollToCatalog,
    onScrollToAbout,
}: HomeHeroSectionProps) {
    const isMobile = variant === "mobile";

    return (
        <section
            aria-label="Hero FCSV Apparel Indonesia"
            className="w-full rounded-[28px] bg-gradient-to-r from-[#240B36] via-[#3B1258] to-[#5B1D99] text-white relative overflow-hidden shadow-md"
        >
            <div
                className={
                    isMobile
                        ? "p-5 sm:p-6 flex flex-col gap-6 relative z-10"
                        : "px-8 lg:px-10 py-8 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10"
                }
            >
                <div
                    className={
                        isMobile
                            ? "flex flex-col gap-5 w-full"
                            : "flex-1 min-w-0 flex flex-col justify-between gap-6"
                    }
                >
                    <div className="space-y-4 w-full max-w-[700px]">
                        <div className="inline-flex flex-wrap items-center gap-3 sm:gap-4 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-white/10 border border-white/15 w-fit">
                            <img
                                src="/images/FCSV.png"
                                alt="Logo FCSV Apparel Indonesia"
                                className="h-10 sm:h-14 w-auto object-contain select-none drop-shadow-sm"
                            />
                            <span
                                aria-hidden="true"
                                className="h-6 sm:h-7 w-px bg-white/25"
                            />
                            <span className="text-[11px] sm:text-sm font-bold uppercase tracking-[0.12em] text-purple-100">
                                Konveksi & Katalog Bahan
                            </span>
                        </div>

                        <h1
                            className={
                                isMobile
                                    ? "text-2xl sm:text-3xl font-extrabold leading-snug tracking-tight text-white"
                                    : "text-3xl xl:text-[36px] font-extrabold leading-[1.2] tracking-tight text-white"
                            }
                        >
                            {companyProfile.headline}
                        </h1>

                        <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-[620px]">
                            {companyProfile.leftCard.description} Pilih bahan langsung dari katalog di bawah ini atau konsultasikan kebutuhan seragam tim Anda bersama Admin kami.
                        </p>

                        <div
                            className={
                                isMobile
                                    ? "relative w-full max-w-[280px] sm:max-w-[320px] mx-auto py-2 flex items-center justify-center"
                                    : "relative w-full max-w-[320px] mx-auto py-2 flex lg:hidden items-center justify-center"
                            }
                        >
                            <div className="w-[220px] sm:w-[250px] aspect-square rounded-full bg-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                            <img
                                src={companyProfile.heroImage}
                                alt="Koleksi Custom Jersey FCSV Apparel Indonesia"
                                className="relative z-10 w-full h-auto max-h-[300px] sm:max-h-[330px] object-contain object-center drop-shadow-2xl select-none"
                            />
                        </div>

                        <div
                            className={
                                isMobile
                                    ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1"
                                    : "flex flex-wrap items-center gap-3 pt-1"
                            }
                        >
                            <button
                                type="button"
                                onClick={onScrollToCatalog}
                                className="min-h-[48px] px-5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <Compass className="w-4 h-4 text-[#5B1D99] shrink-0" />
                                <span>Lihat Katalog Bahan ({totalProducts})</span>
                            </button>

                            <Link
                                to={companyProfile.leftCard.primaryCtaHref}
                                className="min-h-[48px] px-5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <Shirt className="w-4 h-4 shrink-0" />
                                <span>{companyProfile.leftCard.primaryCtaLabel}</span>
                            </Link>

                            <button
                                type="button"
                                onClick={onScrollToAbout}
                                className={
                                    isMobile
                                        ? "sm:col-span-2 min-h-[48px] px-4 rounded-xl border border-white/30 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                        : "min-h-[48px] px-4 rounded-xl border border-white/30 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                }
                            >
                                <Info className="w-4 h-4 shrink-0 text-white/85" />
                                <span>Profil & Kontak Perusahaan</span>
                            </button>
                        </div>
                    </div>

                    <div
                        className={
                            isMobile
                                ? "grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/15 pt-4"
                                : "grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-white/15 pt-5"
                        }
                    >
                        <div className="space-y-0.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-200">
                                Spesifikasi Produksi
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-white">
                                100% Sublimasi Full Print
                            </p>
                            <p className="text-xs text-white/75">
                                Warna tajam pada kain dryfit pilihan
                            </p>
                        </div>

                        <div className="space-y-0.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-200">
                                Rentang Ukuran Tim
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-white">
                                Reguler XS-2XL & Big Size 3XL-5XL
                            </p>
                            <p className="text-xs text-white/75">
                                Tersedia model lengan pendek & panjang
                            </p>
                        </div>

                        <div className="space-y-0.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-200">
                                Transparansi Pesanan
                            </p>
                            <Link
                                to={companyProfile.rightCard.secondaryCtaHref}
                                className="text-xs sm:text-sm font-bold text-[#A3E635] hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                            >
                                <span>Lacak Progres Produksi</span>
                            </Link>
                            <p className="text-xs text-white/75">
                                Pantau status desain, cetak, hingga jahit
                            </p>
                        </div>
                    </div>
                </div>

                {!isMobile && (
                    <div className="hidden lg:flex relative w-[340px] xl:w-[400px] shrink-0 items-center justify-center self-center">
                        <div className="w-[240px] sm:w-[280px] xl:w-[320px] aspect-square rounded-full bg-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                        <img
                            src={companyProfile.heroImage}
                            alt="Koleksi Custom Jersey FCSV Apparel Indonesia"
                            className="relative z-10 w-full h-auto max-h-[360px] xl:max-h-[390px] object-contain object-center drop-shadow-2xl select-none"
                        />
                    </div>
                )}
            </div>
        </section>
    );
}
