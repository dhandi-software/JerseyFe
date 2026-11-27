import * as React from "react";
import { Link } from "react-router";
import { Heart, Eye } from "lucide-react";
import { useProducts } from "~/hooks/useProducts";
import { useWishlist } from "~/hooks/useWishlist";
import { cn } from "~/lib/utils";

interface ProductRelatedWidgetSectionProps {
  currentProductId: string | number;
  currentCategory?: string;
  variant?: "desktop" | "mobile";
}

export function ProductRelatedWidgetSection({
  currentProductId,
  variant = "desktop",
}: ProductRelatedWidgetSectionProps) {
  const isMobile = variant === "mobile";
  const { products, loading } = useProducts();
  const { addToWishlist, isInWishlist } = useWishlist();

  const related = products
    .filter((p) => String(p.id) !== String(currentProductId))
    .slice(0, 4);

  if (loading || related.length === 0) {
    return null;
  }

  const handleToggleWishlist = (e: React.MouseEvent, p: any) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist({
      id: p.id,
      name: p.title,
      price: p.price,
      image: p.image,
      stockStatus: "IN STOCK",
      category: p.category,
    });
  };

  return (
    <section className={cn(isMobile ? "pt-2 space-y-3.5" : "mt-12 space-y-6")}>
      <div
        className={cn(
          "flex items-center justify-between gap-2 pb-3 border-b",
          isMobile ? "border-white/10" : "pb-4 border-zinc-200",
        )}
      >
        <div className="min-w-0">
          <h2
            className={cn(
              "font-extrabold tracking-tight",
              isMobile ? "text-base text-white" : "text-xl text-zinc-900",
            )}
          >
            Produk Jersey Terkait
          </h2>
          <p
            className={cn(
              "text-xs mt-0.5",
              isMobile ? "text-slate-400" : "text-zinc-600",
            )}
          >
            Pilihan bahan kain &amp; produk lainnya dari katalog FCSV
          </p>
        </div>
        <Link
          to="/category"
          className={cn(
            "text-xs font-bold shrink-0 transition-colors",
            isMobile
              ? "text-[#B4F000] active:underline"
              : "text-[#B83B14] hover:text-zinc-900",
          )}
        >
          {isMobile ? "Lihat Semua" : "Lihat Semua di List Category"}
        </Link>
      </div>

      <div
        className={cn(
          "grid gap-3.5",
          isMobile
            ? "grid-cols-2"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
        )}
      >
        {related.map((prod) => {
          const isWished = isInWishlist(prod.id);

          return (
            <div
              key={prod.id}
              className={cn(
                "rounded-2xl border flex flex-col justify-between transition-all duration-200 group",
                isMobile
                  ? "bg-[#14141B] border-white/10 p-3"
                  : "bg-white border-zinc-200 p-4 shadow-2xs hover:shadow-md hover:border-zinc-300",
              )}
            >
              <div>
                <div
                  className={cn(
                    "relative w-full aspect-square rounded-xl p-2 overflow-hidden flex items-center justify-center",
                    isMobile
                      ? "bg-[#0B0B0F] border border-white/10"
                      : "bg-zinc-50",
                  )}
                >
                  <img
                    src={prod.image || "/images/mockup-jersey.jpg"}
                    alt={prod.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/images/mockup-jersey.jpg";
                    }}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />

                  <button
                    type="button"
                    onClick={(e) => handleToggleWishlist(e, prod)}
                    className={cn(
                      "absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer",
                      isMobile
                        ? isWished
                          ? "bg-rose-500/20 text-rose-400 border-rose-500/30"
                          : "bg-[#14141B]/90 text-slate-300 border-white/10"
                        : cn(
                            "top-2.5 right-2.5 w-9 h-9 bg-white text-zinc-700 hover:bg-rose-50 hover:text-rose-600 shadow-xs border-zinc-200",
                            isWished &&
                              "bg-rose-50 text-rose-600 ring-2 ring-rose-300",
                          ),
                    )}
                    title={
                      isWished ? "Hapus dari Favorit" : "Tambah ke Favorit"
                    }
                    aria-label="Wishlist"
                  >
                    <Heart
                      className={cn(
                        "w-3.5 h-3.5",
                        isWished &&
                          (isMobile
                            ? "fill-current text-rose-400"
                            : "fill-current text-rose-600"),
                      )}
                    />
                  </button>
                </div>

                <div className="mt-2.5 space-y-1">
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wider block truncate",
                      isMobile ? "text-[#B4F000]" : "text-[11px] text-[#B83B14]",
                    )}
                  >
                    {prod.category || "Bahan Jersey"}
                  </span>
                  <Link
                    to={`/product/${prod.id}`}
                    className={cn(
                      "text-xs sm:text-sm font-extrabold line-clamp-1 leading-snug transition-colors block",
                      isMobile
                        ? "text-white active:text-[#B4F000]"
                        : "text-zinc-900 group-hover:text-[#B83B14]",
                    )}
                  >
                    {prod.title}
                  </Link>
                  {!isMobile && (
                    <p className="text-xs text-zinc-600 line-clamp-2 pt-0.5">
                      {prod.description ||
                        "Bahan kain jersey pilihan dari katalog FCSV Apparel."}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3">
                <Link
                  to={`/product/${prod.id}`}
                  className={cn(
                    "w-full min-h-[40px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors",
                    isMobile
                      ? "bg-[#0B0B0F] border border-white/10 text-white active:border-[#B4F000]/40"
                      : "min-h-[44px] py-2.5 font-extrabold uppercase tracking-wider bg-zinc-900 hover:bg-[#B83B14] text-white",
                  )}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Detail</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
