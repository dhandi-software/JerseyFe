import { Link, useNavigate } from "react-router";
import {
  Home,
  ChevronRight,
  Heart,
  Check,
  Truck,
  ShieldCheck,
  RotateCcw,
  ArrowLeft,
  Shirt,
  Package,
  Layers,
  Ruler,
} from "lucide-react";
import { useWishlist } from "~/hooks/useWishlist";
import { useProductDetail } from "~/hooks/useProductDetail";
import { ProductDetailInfoTabs } from "../components/ProductDetailInfoTabs";
import { ProductRelatedWidgetSection } from "../components/ProductRelatedWidgetSection";
import { cn } from "~/lib/utils";

export function ProductDetailMobile() {
  const navigate = useNavigate();
  const { addToWishlist, isInWishlist } = useWishlist();
  const {
    product,
    loading,
    error,
    selectedImage,
    setSelectedImage,
    selectedColor,
    setSelectedColor,
    selectedSize,
    setSelectedSize,
    activeTab,
    setActiveTab,
  } = useProductDetail();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] py-5 px-4 space-y-4 animate-pulse">
        <div className="mx-auto max-w-lg space-y-4">
          <div className="h-10 bg-[#14141B] border border-white/10 rounded-xl w-56" />
          <div className="bg-[#14141B] rounded-2xl p-4 border border-white/10 space-y-4">
            <div className="aspect-4/3 bg-white/5 rounded-xl" />
            <div className="h-5 bg-white/10 rounded w-1/2" />
            <div className="h-7 bg-white/10 rounded w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[65vh] bg-[#0B0B0F] text-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="w-14 h-14 rounded-2xl bg-[#14141B] border border-white/10 flex items-center justify-center text-[#B4F000] mb-3">
          <Package className="w-7 h-7" />
        </div>
        <h2 className="text-lg font-extrabold text-white">
          Produk Tidak Ditemukan
        </h2>
        <p className="text-xs text-slate-400 max-w-xs mt-1 mb-5 leading-relaxed">
          {error ||
            "Produk yang Anda cari tidak tersedia atau belum ditambahkan oleh admin."}
        </p>
        <Link
          to="/category"
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Koleksi Jersey</span>
        </Link>
      </div>
    );
  }

  const handleToggleWishlist = () => {
    addToWishlist({
      id: product.id,
      name: product.title,
      price: product.rawPrice,
      originalPrice: product.rawOriginalPrice,
      image: selectedImage || product.images[0],
      stockStatus: product.isAvailable ? "IN STOCK" : "OUT OF STOCK",
      category: product.category,
    });
  };

  const isLiked = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white pt-4 px-4 pb-28 font-sans">
      <div className="mx-auto max-w-lg space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="bg-[#14141B] py-2.5 px-3.5 rounded-xl border border-white/10 flex items-center gap-1.5 text-xs font-medium text-slate-400 overflow-x-auto no-scrollbar"
        >
          <Link
            to="/"
            className="flex items-center gap-1 text-slate-300 active:text-[#B4F000] shrink-0 font-semibold"
          >
            <Home className="size-3.5 text-slate-400 shrink-0" />
            <span>Beranda</span>
          </Link>

          <ChevronRight className="size-3.5 text-slate-600 shrink-0" />

          <Link
            to="/category"
            className="text-slate-300 active:text-[#B4F000] shrink-0 font-semibold"
          >
            Koleksi Jersey
          </Link>

          <ChevronRight className="size-3.5 text-slate-600 shrink-0" />

          <span className="font-bold text-[#B4F000] truncate max-w-[150px] shrink-0">
            {product.title}
          </span>
        </nav>

        <div className="bg-[#14141B] p-4 rounded-2xl border border-white/10 space-y-4">
          <div className="aspect-4/3 w-full rounded-xl border border-white/10 bg-[#0B0B0F] relative overflow-hidden flex items-center justify-center p-4">
            <img
              src={selectedImage || product.images[0]}
              alt={product.title}
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/mockup-jersey.jpg";
              }}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {product.images.map((imgUrl, idx) => {
                const isSelected =
                  (selectedImage || product.images[0]) === imgUrl;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    className={cn(
                      "size-14 rounded-xl border-2 overflow-hidden flex items-center justify-center p-1 bg-[#0B0B0F] shrink-0 cursor-pointer transition-colors",
                      isSelected ? "border-[#B4F000]" : "border-white/10",
                    )}
                    aria-label={`Foto ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} thumb ${idx + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0B0F] px-2.5 py-1 text-[11px] font-bold text-slate-200 border border-white/10 uppercase">
              <Layers className="size-3 text-[#B4F000]" />
              <span>{product.category}</span>
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold border",
                product.isAvailable
                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                  : "bg-rose-500/15 text-rose-300 border-rose-500/30",
              )}
            >
              <Check className="size-3" />
              <span>{product.availability}</span>
            </span>
          </div>

          <h1 className="text-xl font-extrabold text-white leading-snug tracking-tight">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 text-xs text-slate-400 pb-3 border-b border-white/10 flex-wrap">
            <span>
              Kode: <strong className="text-white">{product.sku}</strong>
            </span>
            <span className="text-slate-600">•</span>
            <span>
              Brand: <strong className="text-[#B4F000]">{product.brand}</strong>
            </span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-1 gap-2.5 bg-[#0B0B0F] p-3.5 rounded-xl border border-white/10">
            <div className="flex items-center gap-2.5">
              <Package className="w-4 h-4 text-[#B4F000] shrink-0" />
              <div className="text-xs">
                <span className="text-slate-400 font-medium">
                  Status Bahan:{" "}
                </span>
                <strong className="text-white">{product.availability}</strong>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Ruler className="w-4 h-4 text-[#B4F000] shrink-0" />
              <div className="text-xs">
                <span className="text-slate-400 font-medium">
                  Pilihan Produksi:{" "}
                </span>
                <strong className="text-white">
                  Pendek &amp; Panjang (S s/d 5XL)
                </strong>
              </div>
            </div>
          </div>

          {product.colors.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                Referensi Warna:{" "}
                <span className="text-[#B4F000]">
                  {product.colors.find((c) => c.id === selectedColor)?.name}
                </span>
              </label>
              <div className="flex items-center gap-2.5 flex-wrap">
                {product.colors.map((color) => {
                  const isSelected = selectedColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color.id)}
                      className={cn(
                        "size-10 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer",
                        isSelected
                          ? "border-[#B4F000] ring-2 ring-[#B4F000]/30 scale-105"
                          : "border-white/20",
                      )}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    >
                      {isSelected && (
                        <Check
                          className={cn(
                            "size-4",
                            color.hex === "#FFFFFF" || color.hex === "#F9FAFB"
                              ? "text-slate-950"
                              : "text-white",
                          )}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {product.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                Ukuran Tersedia:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-w-[44px] min-h-[44px] px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer border flex items-center justify-center",
                        isSelected
                          ? "bg-[#B4F000] border-[#B4F000] text-slate-950 font-extrabold"
                          : "bg-[#0B0B0F] border-white/10 text-slate-200",
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-slate-300 text-center">
            <div className="flex flex-col items-center gap-1.5 text-[11px] font-semibold">
              <Truck className="size-4 text-[#B4F000]" />
              <span>Kirim Cepat</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-[11px] font-semibold">
              <ShieldCheck className="size-4 text-[#B4F000]" />
              <span>Bahan Resmi</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-[11px] font-semibold">
              <RotateCcw className="size-4 text-[#B4F000]" />
              <span>Garansi Mutu</span>
            </div>
          </div>

          <ProductDetailInfoTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            product={product}
            variant="mobile"
          />
        </div>

        <ProductRelatedWidgetSection
          currentProductId={product.id}
          currentCategory={product.category}
          variant="mobile"
        />
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-[#0B0B0F]/95 backdrop-blur border-t border-white/10 p-3 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleWishlist}
          title={isLiked ? "Hapus dari Favorit" : "Simpan ke Favorit"}
          aria-label={isLiked ? "Hapus dari Favorit" : "Simpan ke Favorit"}
          className={cn(
            "w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0",
            isLiked
              ? "bg-rose-500/15 text-rose-400 border-rose-500/30"
              : "bg-[#14141B] border-white/10 text-slate-300 active:text-rose-400",
          )}
        >
          <Heart
            className={cn("size-5", isLiked && "fill-current text-rose-400")}
          />
        </button>

        <Link
          to="/category"
          className="min-h-[48px] px-3.5 rounded-xl border border-white/10 bg-[#14141B] text-white font-bold text-xs flex items-center justify-center gap-1.5 shrink-0"
        >
          <ArrowLeft className="size-4" />
          <span>Katalog</span>
        </Link>

        <button
          type="button"
          disabled={!product.isAvailable}
          onClick={() =>
            navigate(
              `/customer/custom-jersey/detail/${product.id}?size=${encodeURIComponent(selectedSize)}`,
            )
          }
          className={cn(
            "flex-1 min-h-[48px] px-4 font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-colors",
            product.isAvailable
              ? "bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 cursor-pointer"
              : "bg-white/10 text-slate-500 cursor-not-allowed",
          )}
        >
          <Shirt className="size-4" />
          <span>{product.isAvailable ? "Pesan Custom" : "Bahan Habis"}</span>
        </button>
      </div>
    </div>
  );
}
