import {
    PackageCheck,
    Sparkles,
    RotateCcw,
    Check,
    LayoutGrid,
} from "lucide-react";
import { cn } from "~/lib/utils";
import type { HomeFilterSidebarProps } from "~/types";

export function HomeCatalogFilterSidebar({
    totalMatched,
    onlyAvailable,
    onToggleOnlyAvailable,
    onlyFeatured,
    onToggleOnlyFeatured,
    categoryOptions,
    selectedCategories,
    onToggleCategory,
    materialOptions,
    selectedMaterials,
    onToggleMaterial,
    onResetFilters,
    variant = "desktop",
}: HomeFilterSidebarProps) {
    const isMobile = variant === "mobile";

    return (
        <aside
            aria-label="Filter Katalog Produk"
            className="w-full lg:w-[290px] shrink-0 flex flex-col gap-3"
        >
            <div
                className={cn(
                    "border border-white/10 space-y-4",
                    isMobile
                        ? "bg-[#14141B] rounded-2xl p-4"
                        : "bg-[#120E1E] rounded-3xl p-5 space-y-5",
                )}
            >
                <div className="flex items-center gap-2.5 px-1">
                    <div
                        className={cn(
                            "w-9 h-9 rounded-xl border flex items-center justify-center shrink-0",
                            isMobile
                                ? "bg-[#0B0B0F] border-white/10 text-[#B4F000]"
                                : "bg-purple-600/25 border-purple-400/30 text-[#B4F000]",
                        )}
                    >
                        <LayoutGrid className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                        Filter Katalog
                    </h3>
                </div>

                <div className="space-y-2.5">
                    <div
                        className={cn(
                            "rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 border border-white/10 min-h-[50px]",
                            isMobile ? "bg-[#0B0B0F]" : "bg-white/5 rounded-2xl min-h-[52px]",
                        )}
                    >
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div
                                className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                                    isMobile
                                        ? "bg-[#14141B] text-slate-300"
                                        : "bg-emerald-500/20 text-emerald-300",
                                )}
                            >
                                <PackageCheck className="w-4 h-4" />
                            </div>
                            <span
                                className={cn(
                                    "font-semibold text-slate-100 truncate",
                                    isMobile ? "text-sm" : "text-[15px]",
                                )}
                            >
                                Ready Stock
                            </span>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={onlyAvailable}
                            aria-label="Filter Ready Stock"
                            onClick={onToggleOnlyAvailable}
                            className={cn(
                                "w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                onlyAvailable ? "bg-[#B4F000]" : "bg-white/15",
                            )}
                        >
                            <span
                                className={cn(
                                    "w-5 h-5 rounded-full shadow-xs transition-transform",
                                    onlyAvailable
                                        ? "translate-x-5 bg-slate-950"
                                        : "translate-x-0 bg-white",
                                )}
                            />
                        </button>
                    </div>

                    <div
                        className={cn(
                            "rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 border border-white/10 min-h-[50px]",
                            isMobile ? "bg-[#0B0B0F]" : "bg-white/5 rounded-2xl min-h-[52px]",
                        )}
                    >
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div
                                className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                                    isMobile
                                        ? "bg-[#14141B] text-slate-300"
                                        : "bg-purple-500/20 text-purple-300",
                                )}
                            >
                                <Sparkles className="w-4 h-4" />
                            </div>
                            <span
                                className={cn(
                                    "font-semibold text-slate-100 truncate",
                                    isMobile ? "text-sm" : "text-[15px]",
                                )}
                            >
                                Produk Unggulan
                            </span>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={onlyFeatured}
                            aria-label="Filter Produk Unggulan"
                            onClick={onToggleOnlyFeatured}
                            className={cn(
                                "w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                onlyFeatured ? "bg-[#B4F000]" : "bg-white/15",
                            )}
                        >
                            <span
                                className={cn(
                                    "w-5 h-5 rounded-full shadow-xs transition-transform",
                                    onlyFeatured
                                        ? "translate-x-5 bg-slate-950"
                                        : "translate-x-0 bg-white",
                                )}
                            />
                        </button>
                    </div>
                </div>

                {categoryOptions.length > 0 && (
                    <>
                        <div className="h-px bg-white/10" />

                        <div className="space-y-2.5">
                            <h4 className="text-sm font-bold text-slate-200 tracking-wide px-1">
                                Kategori Jersey
                            </h4>
                            <div className="space-y-1">
                                {categoryOptions.map((opt) => {
                                    const checked = selectedCategories.includes(
                                        opt.label,
                                    );
                                    return (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() =>
                                                onToggleCategory(opt.label)
                                            }
                                            className="w-full min-h-[42px] flex items-center gap-2.5 text-left group cursor-pointer px-1.5 py-1.5 rounded-xl hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                        >
                                            <span
                                                className={cn(
                                                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0",
                                                    checked
                                                        ? "bg-[#B4F000] border-[#B4F000] text-slate-950"
                                                        : "bg-transparent border-slate-500 group-hover:border-[#B4F000]",
                                                )}
                                            >
                                                {checked && (
                                                    <Check className="w-3 h-3 stroke-[3]" />
                                                )}
                                            </span>
                                            <span className="text-[15px] font-medium text-slate-100 group-hover:text-white truncate">
                                                {opt.label}
                                            </span>
                                            <span className="text-sm text-slate-400 font-semibold shrink-0 ml-auto">
                                                ({opt.count})
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </>
                )}

                {materialOptions.length > 0 && (
                    <>
                        <div className="h-px bg-white/10" />

                        <div className="space-y-2.5">
                            <h4 className="text-sm font-bold text-slate-200 tracking-wide px-1">
                                Jenis Bahan
                            </h4>
                            <div className="space-y-1">
                                {materialOptions.map((opt) => {
                                    const checked = selectedMaterials.includes(
                                        opt.label,
                                    );
                                    return (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() =>
                                                onToggleMaterial(opt.label)
                                            }
                                            className="w-full min-h-[42px] flex items-center gap-2.5 text-left group cursor-pointer px-1.5 py-1.5 rounded-xl hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                        >
                                            <span
                                                className={cn(
                                                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0",
                                                    checked
                                                        ? "bg-[#B4F000] border-[#B4F000] text-slate-950"
                                                        : "bg-transparent border-slate-500 group-hover:border-[#B4F000]",
                                                )}
                                            >
                                                {checked && (
                                                    <Check className="w-3 h-3 stroke-[3]" />
                                                )}
                                            </span>
                                            <span className="text-[15px] font-medium text-slate-100 group-hover:text-white truncate">
                                                {opt.label}
                                            </span>
                                            <span className="text-sm text-slate-400 font-semibold shrink-0 ml-auto">
                                                ({opt.count})
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </>
                )}

                <div className="h-px bg-white/10" />

                <button
                    type="button"
                    onClick={onResetFilters}
                    className={cn(
                        "w-full min-h-[44px] flex items-center justify-center gap-2 text-sm font-bold transition-colors cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                        isMobile
                            ? "bg-[#0B0B0F] border border-white/10 text-slate-200 active:text-[#B4F000]"
                            : "text-purple-300 hover:text-[#B4F000]",
                    )}
                >
                    <span>Reset Semua Filter</span>
                    <RotateCcw className="w-4 h-4" />
                </button>
            </div>

            {!isMobile && (
                <div className="bg-[#120E1E] border border-white/10 text-slate-200 font-semibold text-sm rounded-2xl py-3.5 px-4 text-center">
                    Ditemukan{" "}
                    <span className="text-[#B4F000] font-extrabold">
                        {totalMatched}
                    </span>{" "}
                    produk
                </div>
            )}
        </aside>
    );
}
