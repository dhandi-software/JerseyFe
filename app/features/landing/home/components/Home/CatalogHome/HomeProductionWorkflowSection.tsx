import { Link } from "react-router";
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
            className={
                isMobile
                    ? "w-full bg-white border border-slate-200 rounded-2xl p-5 space-y-5 scroll-mt-20"
                    : "w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:px-10 lg:py-8 space-y-6 scroll-mt-24"
            }
        >
            <div
                className={
                    isMobile
                        ? "border-b border-slate-200 pb-4 flex flex-col gap-3"
                        : "border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
                }
            >
                <div className="space-y-1">
                    <h2
                        className={
                            isMobile
                                ? "text-lg font-bold text-slate-950 tracking-tight"
                                : "text-xl sm:text-2xl font-bold text-slate-950 tracking-tight"
                        }
                    >
                        Alur Produksi Pesanan di Workshop
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                        Tahapan pengerjaan pesanan jersey tim dari pemeriksaan data pemain hingga pengiriman.
                    </p>
                </div>

                <Link
                    to="/tracking"
                    className={
                        isMobile
                            ? "min-h-[44px] w-full px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                            : "min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center shrink-0 w-fit transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                    }
                >
                    Lacak Status Pesanan
                </Link>
            </div>

            <ol
                className={
                    isMobile
                        ? "grid grid-cols-1 gap-4"
                        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
                }
            >
                {stages.map((stage) => (
                    <li
                        key={stage.step}
                        className="space-y-1.5 border-l-2 border-slate-200 pl-3.5 lg:border-l-0 lg:pl-0 lg:border-t lg:border-slate-200 lg:pt-4"
                    >
                        <div className="flex items-baseline gap-2">
                            <span className="text-xs font-bold text-slate-500 tabular-nums">
                                {stage.step}.
                            </span>
                            <h3 className="text-sm font-bold text-slate-950 leading-snug">
                                {stage.title}
                            </h3>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            {stage.description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
