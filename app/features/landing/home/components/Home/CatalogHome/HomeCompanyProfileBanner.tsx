import { Link } from "react-router";
import { ArrowRight, Award, Clock, Sparkles } from "lucide-react";
import type { HomeCompanyStorySectionProps } from "~/types";

export function HomeCompanyProfileBanner({
    companyProfile,
    variant = "desktop",
}: HomeCompanyStorySectionProps) {
    const isMobile = variant === "mobile";

    return (
        <section
            id="tentang-kami"
            aria-label="Tentang Perusahaan & Kontak FCSV Apparel Indonesia"
            className="w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#120E1E] scroll-mt-24"
        >
            <div
                className={
                    isMobile
                        ? "flex flex-col"
                        : "grid grid-cols-1 lg:grid-cols-12 items-stretch"
                }
            >
                {/* Left Visual — hidden on mobile so no oversized banner clutters small screens */}
                {!isMobile && (
                    <div className="lg:col-span-4 relative min-h-[220px] lg:min-h-full bg-[#0A0812] overflow-hidden">
                        <img
                            src="/images/banner_fcsv.png"
                            alt="Workshop Konveksi Jersey FCSV Apparel Indonesia"
                            className="w-full h-full object-cover object-center opacity-85"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#120E1E]/40 to-[#120E1E]"
                        />
                        {/* Diagonal violet & lime corner slashes */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 180 180"
                            fill="none"
                            className="pointer-events-none select-none absolute top-0 left-0 w-24 h-24"
                        >
                            <polygon points="0,0 78,0 0,95" fill="#7C3AED" fillOpacity="0.85" />
                            <polygon points="0,95 92,0 112,0 0,122" fill="#B4F000" fillOpacity="0.85" />
                        </svg>
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 180 140"
                            fill="none"
                            className="pointer-events-none select-none absolute bottom-0 left-0 w-28 h-24"
                        >
                            <polygon points="0,140 75,45 92,45 22,140" fill="#B4F000" />
                            <polygon points="28,140 110,45 140,45 64,140" fill="#7C3AED" fillOpacity="0.7" />
                        </svg>
                    </div>
                )}

                {/* Center Copy */}
                <div className={isMobile ? "p-5 flex flex-col justify-center space-y-3" : "lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-4"}>
                    <div className="flex items-center gap-3">
                        <span className={isMobile ? "text-[11px] font-bold uppercase tracking-[0.16em] text-purple-300" : "text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-purple-300"}>
                            Tentang FCSV Apparel
                        </span>
                        <span
                            aria-hidden="true"
                            className="h-px flex-1 max-w-[64px] bg-[#B4F000]/60"
                        />
                    </div>

                    <h2
                        className={
                            isMobile
                                ? "text-lg font-black text-white tracking-tight leading-snug"
                                : "text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-tight"
                        }
                    >
                        Konveksi Jersey Profesional di{" "}
                        <span className="text-[#B4F000]">Indonesia</span>
                    </h2>

                    <p className={isMobile ? "text-xs text-slate-300 leading-relaxed" : "text-base lg:text-lg text-slate-200 leading-relaxed"}>
                        {companyProfile.summaryQuote}{" "}
                        {companyProfile.qualityCommitment}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <Link
                            to="/visi-misi"
                            className={
                                isMobile
                                    ? "min-h-[40px] px-4 rounded-full bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5"
                                    : "min-h-[52px] px-6 rounded-full bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-base font-extrabold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                            }
                        >
                            <span>Pelajari Lebih Lanjut</span>
                            <ArrowRight className={isMobile ? "w-3.5 h-3.5" : "w-5 h-5"} />
                        </Link>
                        <a
                            href={companyProfile.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                                isMobile
                                    ? "min-h-[40px] px-4 rounded-full border border-white/15 bg-white/5 text-white text-xs font-semibold inline-flex items-center justify-center"
                                    : "min-h-[52px] px-6 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-base font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                            }
                        >
                            Hubungi via WhatsApp
                        </a>
                    </div>
                </div>

                {/* Right Highlights */}
                <div className={isMobile ? "border-t border-white/10 p-5 flex flex-col justify-center gap-3.5 bg-white/[0.02]" : "lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-center gap-5 bg-white/[0.02]"}>
                    <div className="flex items-start gap-3">
                        <div className={isMobile ? "w-9 h-9 rounded-lg bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0" : "w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0"}>
                            <Award className={isMobile ? "w-4 h-4" : "w-6 h-6"} />
                        </div>
                        <div>
                            <p className={isMobile ? "text-xs font-bold text-white" : "text-base lg:text-lg font-bold text-white"}>
                                Sublimasi Full Print
                            </p>
                            <p className={isMobile ? "text-xs text-slate-300 mt-0.5" : "text-sm lg:text-base text-slate-300 mt-0.5"}>
                                Warna tajam dan tahan cuci
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className={isMobile ? "w-9 h-9 rounded-lg bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0" : "w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0"}>
                            <Clock className={isMobile ? "w-4 h-4" : "w-6 h-6"} />
                        </div>
                        <div>
                            <p className={isMobile ? "text-xs font-bold text-white" : "text-base lg:text-lg font-bold text-white"}>
                                Produksi Cepat &amp; Tepat Waktu
                            </p>
                            <p className={isMobile ? "text-xs text-slate-300 mt-0.5" : "text-sm lg:text-base text-slate-300 mt-0.5"}>
                                {companyProfile.operationalHours}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className={isMobile ? "w-9 h-9 rounded-lg bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0" : "w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0"}>
                            <Sparkles className={isMobile ? "w-4 h-4" : "w-6 h-6"} />
                        </div>
                        <div>
                            <p className={isMobile ? "text-xs font-bold text-white" : "text-base lg:text-lg font-bold text-white"}>
                                Layanan Custom Sesuai Keinginan
                            </p>
                            <p className={isMobile ? "text-xs text-slate-300 mt-0.5" : "text-sm lg:text-base text-slate-300 mt-0.5"}>
                                Bebas nama, nomor punggung &amp; logo tim
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
