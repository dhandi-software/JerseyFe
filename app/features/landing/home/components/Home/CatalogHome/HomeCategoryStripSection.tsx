import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "~/lib/utils";
import { useCategoryStripScroll } from "~/hooks";
import type { HomeCategoryStripSectionProps } from "~/types";

export function HomeCategoryStripSection({
    categories,
    activeCategoryId,
    onSelectCategory,
    variant = "desktop",
}: HomeCategoryStripSectionProps) {
    const isMobile = variant === "mobile";
    const {
        scrollRef,
        hasOverflow,
        canScrollLeft,
        canScrollRight,
        handleScrollLeft,
        handleScrollRight,
    } = useCategoryStripScroll(categories.length);

    return (
        <section aria-label="Kategori Katalog" className="w-full relative">
            {!isMobile && hasOverflow && canScrollLeft && (
                <button
                    type="button"
                    onClick={handleScrollLeft}
                    aria-label="Geser kategori ke kiri"
                    className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#1C162E] border border-white/15 hover:border-[#B4F000] text-white items-center justify-center shadow-lg cursor-pointer transition-colors"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
            )}

            <div
                ref={scrollRef}
                className={cn(
                    "flex items-stretch gap-3.5 overflow-x-auto py-1 scroll-smooth",
                    hasOverflow && canScrollRight && "pr-12",
                    hasOverflow && canScrollLeft && "pl-12",
                )}
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {categories.map((cat) => {
                    const IconComponent = cat.icon;
                    const isActive = activeCategoryId === cat.id;

                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => onSelectCategory(cat.id)}
                            className={cn(
                                "group shrink-0 rounded-2xl p-4 flex flex-col justify-between text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                isMobile
                                    ? "w-[138px] h-[88px] p-3"
                                    : "w-[214px] h-[136px] p-4",
                                isActive
                                    ? "bg-[#1A132C] border-2 border-[#B4F000] shadow-sm"
                                    : "bg-[#120E1E] border border-white/10 hover:border-purple-400/40",
                            )}
                        >
                            <div className="flex items-start justify-between gap-2 w-full">
                                <span
                                    className={cn(
                                        isMobile
                                            ? "text-xs font-semibold leading-snug line-clamp-2"
                                            : "text-base lg:text-lg font-semibold leading-snug line-clamp-2",
                                        isActive
                                            ? "text-white font-bold"
                                            : "text-slate-200 group-hover:text-white",
                                    )}
                                >
                                    {cat.label}
                                </span>
                                <span
                                    className={cn(
                                        "text-xs font-bold px-2 py-0.5 rounded-full shrink-0",
                                        isActive
                                            ? "bg-[#B4F000] text-slate-950"
                                            : "bg-white/10 text-slate-300",
                                    )}
                                >
                                    {cat.count}
                                </span>
                            </div>

                            <div className="flex items-center justify-between w-full pt-1.5">
                                <div
                                    className={cn(
                                        isMobile
                                            ? "w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                                            : "w-11 h-11 rounded-xl flex items-center justify-center transition-colors",
                                        isActive
                                            ? "bg-[#B4F000]/15 text-[#B4F000]"
                                            : "bg-white/5 text-purple-300 group-hover:text-[#B4F000]",
                                    )}
                                >
                                    <IconComponent
                                        className={
                                            isMobile
                                                ? "w-4 h-4 stroke-[1.8]"
                                                : "w-6 h-6 stroke-[1.8]"
                                        }
                                    />
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            {!isMobile && hasOverflow && canScrollRight && (
                <button
                    type="button"
                    onClick={handleScrollRight}
                    aria-label="Geser kategori ke kanan"
                    className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#1C162E] border border-white/15 hover:border-[#B4F000] text-white items-center justify-center shadow-lg cursor-pointer transition-colors"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            )}
        </section>
    );
}
