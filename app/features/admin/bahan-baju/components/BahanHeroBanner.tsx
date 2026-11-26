import { Plus, Layers } from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import type { BahanHeroBannerProps } from "~/types/bahanBaju";

export function BahanHeroBanner({
    onAddClick,
    compact = false,
}: BahanHeroBannerProps) {
    return (
        <section
            aria-label="Ringkasan manajemen inventori bahan baku"
            className={cn(
                "relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-[#EEF4FF] via-[#E8F0FF] to-[#DCE8FF]",
                compact ? "p-5" : "min-h-[220px] px-7 py-7 lg:px-9 lg:py-8 flex items-center",
            )}
        >
            {/* Custom warehouse illustration scaled by height so the head & shelves never clip */}
            <img
                src="/images/bahan-hero-banner.jpg"
                alt=""
                aria-hidden="true"
                className={cn(
                    "pointer-events-none select-none absolute inset-y-0 right-0 h-full w-auto max-w-none object-contain object-right",
                    compact ? "hidden sm:block opacity-90" : "hidden md:block",
                )}
            />
            {/* Soft left-to-right fade to blend the illustration edge seamlessly into the pale blue background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF4FF] via-[#EEF4FF]/85 to-transparent md:w-[58%]"
            />

            <div className="relative z-10 max-w-lg">
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-white/85 px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs">
                    <Layers className="h-3.5 w-3.5 text-blue-600" />
                    <span>Kelola Inventori</span>
                </div>

                <h2
                    className={cn(
                        "mt-3 font-extrabold tracking-tight text-slate-900",
                        compact ? "text-xl leading-snug" : "text-2xl lg:text-[28px] leading-tight",
                    )}
                >
                    Stok Bahan Baku Selalu{" "}
                    <span className="text-blue-600">Terkontrol</span>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Pantau dan kelola bahan baku secara real-time untuk mendukung
                    proses produksi yang lebih lancar.
                </p>

                <div className="mt-5">
                    <Button
                        type="button"
                        onClick={onAddClick}
                        className="h-10 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                        <Plus className="mr-1.5 h-4 w-4" />
                        Tambah Bahan
                    </Button>
                </div>
            </div>
        </section>
    );
}
