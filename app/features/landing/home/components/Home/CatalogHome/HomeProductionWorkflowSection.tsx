import { Link } from "react-router";
import {
    ArrowRight,
    PenTool,
    Shirt,
    ShieldCheck,
    PackageCheck,
    Truck,
} from "lucide-react";
import type { HomeProductionWorkflowSectionProps } from "~/types";

const STAGE_ICONS = [PenTool, Shirt, ShieldCheck, PackageCheck, Truck];

export function HomeProductionWorkflowSection({
    stages,
    variant = "desktop",
}: HomeProductionWorkflowSectionProps) {
    const isMobile = variant === "mobile";

    return (
        <section
            id="alur-produksi"
            aria-label="Alur Pengerjaan di Workshop FCSV"
            className="relative overflow-hidden w-full rounded-[28px] border border-white/10 bg-[#120E1E] p-6 sm:p-8 lg:px-10 lg:py-10 space-y-8 scroll-mt-24"
        >
            {/* Bottom-right diagonal athletic slash ornament */}
            <svg
                aria-hidden="true"
                viewBox="0 0 260 160"
                fill="none"
                className="pointer-events-none select-none absolute bottom-0 right-0 w-40 sm:w-56 h-auto"
            >
                <polygon points="150,160 260,30 260,72 185,160" fill="#7C3AED" fillOpacity="0.7" />
                <polygon points="195,160 260,82 260,122 228,160" fill="#B4F000" />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
                <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-3">
                        <span
                            className={
                                isMobile
                                    ? "text-[11px] font-bold uppercase tracking-[0.16em] text-[#B4F000]"
                                    : "text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#B4F000]"
                            }
                        >
                            Alur Produksi
                        </span>
                        <span
                            aria-hidden="true"
                            className="h-px w-10 bg-[#B4F000]/60"
                        />
                    </div>
                    <h2
                        className={
                            isMobile
                                ? "text-lg font-black text-white tracking-tight leading-snug"
                                : "text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-tight"
                        }
                    >
                        Proses Pemesanan yang Mudah &amp;{" "}
                        <span className="text-[#B4F000]">Transparan</span>
                    </h2>
                    <p
                        className={
                            isMobile
                                ? "text-xs text-slate-300 leading-relaxed"
                                : "text-base sm:text-lg text-slate-300 leading-relaxed"
                        }
                    >
                        Dari desain hingga pengiriman, semua proses bisa kamu
                        pantau dengan mudah.
                    </p>
                </div>

                <Link
                    to="/tracking"
                    className={
                        isMobile
                            ? "min-h-[40px] px-4 rounded-full border border-white/15 bg-white/5 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 w-fit transition-colors"
                            : "min-h-[52px] px-6 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#B4F000]/50 text-white text-base font-bold inline-flex items-center justify-center gap-2 shrink-0 w-fit transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                    }
                >
                    <span>Lacak Status Pesanan</span>
                    <ArrowRight className={isMobile ? "w-3.5 h-3.5 text-[#B4F000]" : "w-5 h-5 text-[#B4F000]"} />
                </Link>
            </div>

            {/* Connected 5-step horizontal timeline */}
            <div className="relative z-10">
                {!isMobile && (
                    <div
                        aria-hidden="true"
                        className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#B4F000]/80 via-purple-500/70 to-[#B4F000]/80"
                    />
                )}

                <ol
                    className={
                        isMobile
                            ? "grid grid-cols-1 gap-2.5"
                            : "relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
                    }
                >
                    {stages.map((stage, idx) => {
                        const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
                        if (isMobile) {
                            return (
                                <li
                                    key={stage.step}
                                    className="rounded-xl border border-white/10 bg-[#171226]/90 p-3.5 flex items-start gap-3"
                                >
                                    <span className="w-8 h-8 rounded-full bg-[#0E0A18] border-2 border-[#B4F000] text-[#B4F000] text-xs font-black flex items-center justify-center tabular-nums shrink-0 mt-0.5">
                                        {stage.step}
                                    </span>
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                        <div className="flex items-center gap-1.5">
                                            <Icon className="w-3.5 h-3.5 text-[#B4F000] shrink-0" />
                                            <h3 className="text-sm font-extrabold text-white leading-snug">
                                                {stage.title}
                                            </h3>
                                        </div>
                                        <p className="text-xs text-slate-300 leading-relaxed">
                                            {stage.description}
                                        </p>
                                    </div>
                                </li>
                            );
                        }

                        return (
                            <li
                                key={stage.step}
                                className="relative flex flex-col items-start lg:items-center lg:text-center gap-3.5"
                            >
                                <span className="relative z-10 w-14 h-14 rounded-full bg-[#0E0A18] border-2 border-[#B4F000] text-[#B4F000] text-xl font-black flex items-center justify-center tabular-nums shadow-sm shrink-0">
                                    {stage.step}
                                </span>

                                <div className="w-full flex-1 rounded-2xl border border-white/10 bg-[#171226]/90 p-5 flex flex-col lg:items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-400/20 text-[#B4F000] flex items-center justify-center shrink-0">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg lg:text-xl font-extrabold text-white leading-snug">
                                        {stage.title}
                                    </h3>
                                    <p className="text-base text-slate-300 leading-relaxed">
                                        {stage.description}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
