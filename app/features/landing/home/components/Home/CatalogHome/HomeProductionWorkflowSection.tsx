import type { HomeProductionWorkflowSectionProps } from "~/types";

export function HomeProductionWorkflowSection({
    stages,
    variant = "desktop",
}: HomeProductionWorkflowSectionProps) {
    const isMobile = variant === "mobile";

    return (
        <section
            id="alur-produksi"
            aria-label="Alur Pengerjaan di Workshop FCSV"
            className="w-full bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 lg:px-10 lg:py-8 space-y-6"
        >
            <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B1D99]">
                    ALUR PENGERJAAN
                </p>
                <h2
                    className={
                        isMobile
                            ? "text-xl font-extrabold text-slate-950 tracking-tight"
                            : "text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight"
                    }
                >
                    5 Tahap Produksi Jersey di Workshop FCSV
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                    Setiap pesanan jersey tim dikerjakan secara berurutan di workshop kami dan progresnya dapat dipantau langsung melalui halaman Lacak Pesanan.
                </p>
            </div>

            <ol
                className={
                    isMobile
                        ? "grid grid-cols-1 gap-3"
                        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
                }
            >
                {stages.map((stage) => (
                    <li
                        key={stage.step}
                        className="rounded-xl border border-slate-200/80 bg-[#F8F9FB] p-4 flex flex-col justify-between gap-3"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#5B1D99]/10 text-[#5B1D99] text-xs font-extrabold tabular-nums">
                                Tahap {stage.step}
                            </span>
                        </div>
                        <div className="space-y-1.5">
                            <h3 className="text-sm font-bold text-slate-950 leading-snug">
                                {stage.title}
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                {stage.description}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
