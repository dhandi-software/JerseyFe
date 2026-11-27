import { Link } from "react-router";
import { Heart, ShieldCheck, Eye } from "lucide-react";
import { cn } from "~/lib/utils";
import type { HomeCatalogProductCardProps } from "~/types";

export function HomeCatalogProductCard({
    item,
    isWishlisted,
    onToggleWishlist,
    variant = "desktop",
}: HomeCatalogProductCardProps) {
    const isMobile = variant === "mobile";

    return (
        <article
            className={cn(
                "relative h-full rounded-2xl border border-white/10 transition-all duration-200 flex flex-col justify-between overflow-hidden group",
                isMobile
                    ? "bg-[#14141B]"
                    : "bg-[#120E1E] hover:border-purple-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/40",
            )}
        >
            <div className="flex items-start justify-between gap-2 px-4 pt-3.5">
                <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                    <span
                        className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold border",
                            isMobile
                                ? "text-[11px] bg-[#0B0B0F] border-white/10 text-slate-200"
                                : "text-[13px] rounded-full bg-purple-600/30 border-purple-400/30 text-purple-100",
                        )}
                    >
                        <ShieldCheck
                            className={cn(
                                "w-3.5 h-3.5 shrink-0",
                                isMobile ? "text-[#B4F000]" : "text-purple-300",
                            )}
                        />
                        <span>{item.brand}</span>
                    </span>
                    <span
                        className={cn(
                            "inline-flex items-center px-2.5 py-1 font-bold",
                            isMobile
                                ? "text-[11px] rounded-lg bg-[#0B0B0F] border border-white/10 text-slate-300"
                                : "text-[13px] rounded-full bg-[#B4F000] text-slate-950 font-extrabold",
                        )}
                    >
                        {item.category}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => onToggleWishlist(item)}
                    aria-label={
                        isWishlisted
                            ? "Hapus dari Wishlist"
                            : "Simpan ke Wishlist"
                    }
                    className={cn(
                        "rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                        isMobile ? "w-9 h-9" : "w-8 h-8 sm:w-9 sm:h-9",
                        isWishlisted
                            ? "bg-rose-500/20 text-rose-400"
                            : isMobile
                              ? "bg-[#0B0B0F] border border-white/10 text-slate-300 active:text-rose-400"
                              : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-rose-400",
                    )}
                >
                    <Heart
                        className={cn(
                            "w-4 h-4",
                            isWishlisted && "fill-current text-rose-400",
                        )}
                    />
                </button>
            </div>

            <div className="px-4 pt-3">
                <Link
                    to={`/product/${item.id}`}
                    aria-label={`Lihat detail ${item.title}`}
                    className={cn(
                        "relative w-full aspect-[4/3] rounded-xl border border-white/10 p-2 flex items-center justify-center overflow-hidden group/img focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                        isMobile ? "bg-[#0B0B0F]" : "bg-[#0B0814]",
                    )}
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg group-hover/img:scale-105 transition-transform duration-300"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src =
                                "/images/jersey_hero.webp";
                        }}
                    />
                </Link>
            </div>

            {/* Content & Actions */}
            <div className="px-4 pt-3.5 pb-4 flex-1 flex flex-col justify-between gap-3.5">
                <div className="space-y-1">
                    <Link
                        to={`/product/${item.id}`}
                        className="block group-hover:text-[#B4F000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                    >
                        <h3
                            className={cn(
                                "font-extrabold text-white leading-snug line-clamp-1",
                                isMobile ? "text-base" : "text-xl",
                            )}
                        >
                            {item.title}
                        </h3>
                    </Link>
                    <p
                        className={cn(
                            "text-slate-300 line-clamp-2 leading-relaxed",
                            isMobile ? "text-xs" : "text-[15px]",
                        )}
                    >
                        {item.materialGroup} • {item.description}
                    </p>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
                        <span
                            className={cn(
                                "font-semibold text-slate-400",
                                isMobile ? "text-xs" : "text-sm",
                            )}
                        >
                            Ketersediaan Bahan
                        </span>
                        <span
                            className={cn(
                                "rounded-full font-bold border shrink-0",
                                isMobile
                                    ? "px-2.5 py-0.5 text-[11px]"
                                    : "px-3 py-1 text-[13px]",
                                !item.isAvailable
                                    ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                                    : item.isLowStock
                                      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                                      : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
                            )}
                        >
                            {!item.isAvailable
                                ? "Stok Habis"
                                : item.isLowStock
                                  ? "Stok Tipis"
                                  : "Stok Ready"}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <Link
                            to={`/product/${item.id}`}
                            className={cn(
                                "px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                isMobile
                                    ? "min-h-[44px] text-xs border-white/10 bg-[#0B0B0F] text-white active:bg-white/5"
                                    : "min-h-[46px] text-[15px] border-white/15 bg-white/5 hover:bg-white/10 text-white",
                            )}
                        >
                            <Eye
                                className={
                                    isMobile
                                        ? "w-3.5 h-3.5 shrink-0"
                                        : "w-4 h-4 shrink-0"
                                }
                            />
                            <span>Detail</span>
                        </Link>

                        {item.isAvailable ? (
                            <Link
                                to={`/customer/custom-jersey/detail/${item.id}`}
                                className={cn(
                                    "px-3 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 font-extrabold flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                    isMobile
                                        ? "min-h-[44px] text-xs"
                                        : "min-h-[46px] text-[15px]",
                                )}
                            >
                                Pesan Jersey
                            </Link>
                        ) : (
                            <button
                                type="button"
                                disabled
                                className={cn(
                                    "px-3 rounded-xl bg-white/10 text-slate-400 font-bold flex items-center justify-center text-center cursor-not-allowed",
                                    isMobile
                                        ? "min-h-[44px] text-xs"
                                        : "min-h-[46px] text-[15px]",
                                )}
                            >
                                Bahan Habis
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
