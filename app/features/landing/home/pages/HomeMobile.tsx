import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
    Search,
    ArrowRight,
    LayoutGrid,
    Shirt,
    Compass,
    GitBranch,
    Award,
    HelpCircle,
    PhoneCall,
    MessageCircle,
    Heart,
    Eye,
    RotateCcw,
    AlertCircle,
    PackageOpen,
    PackageSearch,
    Sparkles,
} from "lucide-react";
import { cn } from "~/lib/utils";
import { useHomeCatalog } from "~/hooks";
import {
    HomeCompanyProfileBanner,
    HomeProductionWorkflowSection,
} from "~/features/landing/home/components/Home/CatalogHome";

const MOBILE_SHORTCUTS = [
    {
        label: "Katalog",
        to: "/category",
        icon: LayoutGrid,
        bg: "bg-[#B4F000]/15 border-[#B4F000]/30",
        color: "text-[#B4F000]",
    },
    {
        label: "Custom",
        to: "/customer/custom-jersey",
        icon: Shirt,
        bg: "bg-purple-500/20 border-purple-400/30",
        color: "text-purple-300",
    },
    {
        label: "Lacak",
        to: "/tracking",
        icon: Compass,
        bg: "bg-sky-500/20 border-sky-400/30",
        color: "text-sky-300",
    },
    {
        label: "Alur",
        to: "/#alur-produksi",
        icon: GitBranch,
        bg: "bg-emerald-500/20 border-emerald-400/30",
        color: "text-emerald-300",
    },
    {
        label: "Visi Misi",
        to: "/visi-misi",
        icon: Award,
        bg: "bg-amber-500/20 border-amber-400/30",
        color: "text-amber-300",
    },
    {
        label: "FAQ",
        to: "/faq",
        icon: HelpCircle,
        bg: "bg-pink-500/20 border-pink-400/30",
        color: "text-pink-300",
    },
    {
        label: "Kontak",
        to: "/contact",
        icon: PhoneCall,
        bg: "bg-indigo-500/20 border-indigo-400/30",
        color: "text-indigo-300",
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%20Apparel%2C%20saya%20ingin%20konsultasi%20custom%20jersey.",
        icon: MessageCircle,
        bg: "bg-teal-500/20 border-teal-400/30",
        color: "text-teal-300",
    },
];

export function HomeMobile() {
    const navigate = useNavigate();
    const location = useLocation();
    const [trackingId, setTrackingId] = useState("");

    const {
        companyProfile,
        categoriesStrip,
        allCatalogItems,
        filteredCatalogItems,
        loading,
        error,
        activeCategoryStrip,
        handleSelectCategoryStrip,
        handleResetFilters,
        handleToggleWishlist,
        isProductInWishlist,
        fetchProducts,
    } = useHomeCatalog();

    useEffect(() => {
        if (typeof window === "undefined" || !location.hash) return;
        const targetId = location.hash.replace("#", "");
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    }, [location.hash]);

    const handleQuickTrack = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = trackingId.trim().toUpperCase();
        if (trimmed) {
            navigate(`/tracking?id=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/tracking");
        }
    };

    return (
        <div className="w-full min-h-screen bg-[#0A0812] text-white font-sans overflow-x-hidden pb-6">
            {/* 1. Compact App-Style Welcome & Quick Tracking Card (No Heavy Banner) */}
            <section className="px-4 pt-3 pb-2">
                <div className="rounded-2xl bg-gradient-to-br from-[#1B1333] via-[#130E22] to-[#0E0A19] border border-purple-400/25 p-4 space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#B4F000]">
                                <Sparkles className="w-3 h-3" />
                                FCSV Apparel Indonesia
                            </span>
                            <h1 className="text-lg font-black uppercase italic leading-snug text-white">
                                Konveksi Custom Jersey &amp;{" "}
                                <span className="text-[#B4F000]">
                                    Katalog Bahan
                                </span>
                            </h1>
                        </div>
                    </div>

                    {/* Quick Tracking Search Pill */}
                    <form onSubmit={handleQuickTrack} className="w-full">
                        <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0A0812]/90 p-1 focus-within:border-[#B4F000] transition-colors">
                            <Search className="w-3.5 h-3.5 text-[#B4F000] ml-2 shrink-0" />
                            <input
                                type="text"
                                aria-label="Masukkan ID Tracking Pesanan"
                                value={trackingId}
                                onChange={(e) =>
                                    setTrackingId(e.target.value.toUpperCase())
                                }
                                placeholder="Lacak ID Pesanan (JK-XXXXXX)"
                                className="flex-1 min-w-0 bg-transparent border-none text-white text-xs font-bold placeholder:text-slate-400 placeholder:font-medium focus:outline-none px-1 uppercase tracking-wider"
                            />
                            <button
                                type="submit"
                                className="min-h-[34px] px-3 rounded-lg bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                                <span>Lacak</span>
                                <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* 2. Quick Shortcut Icon Grid (2x4 App Style) */}
            <section aria-label="Menu Cepat FCSV" className="px-4 py-3.5">
                <div className="grid grid-cols-4 gap-y-4 gap-x-2">
                    {MOBILE_SHORTCUTS.map((item) => {
                        const Icon = item.icon;
                        const content = (
                            <>
                                <div
                                    className={cn(
                                        "w-12 h-12 rounded-2xl border flex items-center justify-center",
                                        item.bg,
                                        item.color,
                                    )}
                                >
                                    <Icon className="w-5 h-5 stroke-[1.9]" />
                                </div>
                                <span className="text-[11px] font-semibold text-slate-200 text-center leading-tight">
                                    {item.label}
                                </span>
                            </>
                        );

                        if (item.href) {
                            return (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
                                >
                                    {content}
                                </a>
                            );
                        }

                        return (
                            <Link
                                key={item.label}
                                to={item.to || "/"}
                                className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
                            >
                                {content}
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* 3. Katalog Bahan & Jersey (Horizontal App-Style Section + Category Pills, No Prices) */}
            <section
                id="katalog-produk"
                aria-label="Katalog Produk FCSV"
                className="w-full bg-[#120E1E]/80 border-y border-white/10 py-5 space-y-3.5 scroll-mt-24"
            >
                <div className="px-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                            <h2 className="text-base font-extrabold text-white tracking-tight">
                                Katalog Produk
                            </h2>
                            <span className="px-2 py-0.5 rounded-full bg-[#B4F000] text-slate-950 text-[10px] font-extrabold">
                                {allCatalogItems.length}
                            </span>
                        </div>
                        <Link
                            to="/category"
                            className="text-xs font-bold text-[#B4F000] inline-flex items-center gap-1 shrink-0"
                        >
                            <span>Lihat semua</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                    <p className="text-xs text-slate-400">
                        Pilihan bahan dryfit &amp; model jersey custom produksi workshop FCSV.
                    </p>
                </div>

                {/* Horizontal Category Pills */}
                <div
                    className="flex items-center gap-2 overflow-x-auto px-4 pb-0.5"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {categoriesStrip.map((cat) => {
                        const isActive = activeCategoryStrip === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => handleSelectCategoryStrip(cat.id)}
                                className={cn(
                                    "px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer",
                                    isActive
                                        ? "bg-[#B4F000] text-slate-950"
                                        : "bg-white/5 border border-white/10 text-slate-300",
                                )}
                            >
                                {cat.label} ({cat.count})
                            </button>
                        );
                    })}
                </div>

                {/* Product Cards Carousel / States */}
                {loading ? (
                    <div className="flex gap-3 overflow-x-auto px-4 pb-1">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="w-[172px] h-64 shrink-0 rounded-2xl bg-white/5 animate-pulse"
                            />
                        ))}
                    </div>
                ) : error ? (
                    <div className="mx-4 rounded-2xl bg-[#0A0812] border border-rose-500/30 p-5 text-center space-y-2.5">
                        <AlertCircle className="w-5 h-5 text-rose-400 mx-auto" />
                        <p className="text-xs text-slate-300">{error}</p>
                        <button
                            type="button"
                            onClick={fetchProducts}
                            className="h-9 px-4 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Muat Ulang</span>
                        </button>
                    </div>
                ) : allCatalogItems.length === 0 ? (
                    <div className="mx-4 rounded-2xl bg-[#0A0812] border border-dashed border-white/15 p-6 text-center space-y-2">
                        <PackageOpen className="w-6 h-6 text-[#B4F000] mx-auto" />
                        <p className="text-xs font-bold text-white">
                            Belum Ada Produk Katalog
                        </p>
                    </div>
                ) : filteredCatalogItems.length === 0 ? (
                    <div className="mx-4 rounded-2xl bg-[#0A0812] border border-white/10 p-5 text-center space-y-2.5">
                        <PackageSearch className="w-5 h-5 text-[#B4F000] mx-auto" />
                        <p className="text-xs font-bold text-white">
                            Tidak ada produk di kategori ini
                        </p>
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="h-9 px-4 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                            Reset Filter
                        </button>
                    </div>
                ) : (
                    <div
                        className="flex gap-3 overflow-x-auto px-4 pb-1 snap-x snap-mandatory"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {filteredCatalogItems.map((item) => {
                            const wishlisted = isProductInWishlist(item.id);
                            return (
                                <article
                                    key={item.id}
                                    className="w-[176px] shrink-0 snap-start bg-[#0A0812] rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between"
                                >
                                    <div className="relative aspect-[4/3] bg-[#0F0B1A] p-2 flex items-center justify-center">
                                        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-[#B4F000] text-slate-950 text-[9px] font-extrabold max-w-[110px] truncate">
                                            {item.category}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleToggleWishlist(item)
                                            }
                                            aria-label="Wishlist"
                                            className={cn(
                                                "absolute top-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer",
                                                wishlisted
                                                    ? "bg-rose-500/25 text-rose-400"
                                                    : "bg-black/40 text-slate-200",
                                            )}
                                        >
                                            <Heart
                                                className={cn(
                                                    "w-3.5 h-3.5",
                                                    wishlisted &&
                                                        "fill-current",
                                                )}
                                            />
                                        </button>

                                        <Link
                                            to={`/product/${item.id}`}
                                            className="w-full h-full flex items-center justify-center"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                loading="lazy"
                                                className="max-w-full max-h-full object-contain rounded-lg"
                                                onError={(e) => {
                                                    (
                                                        e.target as HTMLImageElement
                                                    ).src =
                                                        "/images/jersey_hero.webp";
                                                }}
                                            />
                                        </Link>
                                    </div>

                                    <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                                        <div className="space-y-1">
                                            <Link to={`/product/${item.id}`}>
                                                <h3 className="text-xs font-extrabold text-white leading-snug line-clamp-1">
                                                    {item.title}
                                                </h3>
                                            </Link>
                                            <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                                                {item.materialGroup} •{" "}
                                                {item.description}
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <span
                                                className={cn(
                                                    "inline-block px-2 py-0.5 rounded-md text-[10px] font-bold border",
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

                                            <div className="grid grid-cols-2 gap-1.5">
                                                <Link
                                                    to={`/product/${item.id}`}
                                                    className="h-8 rounded-lg border border-white/15 bg-white/5 text-white text-[11px] font-bold inline-flex items-center justify-center gap-1"
                                                >
                                                    <Eye className="w-3 h-3" />
                                                    <span>Detail</span>
                                                </Link>
                                                {item.isAvailable ? (
                                                    <Link
                                                        to={`/customer/custom-jersey/detail/${item.id}`}
                                                        className="h-8 rounded-lg bg-[#B4F000] text-slate-950 text-[11px] font-extrabold inline-flex items-center justify-center"
                                                    >
                                                        Pesan
                                                    </Link>
                                                ) : (
                                                    <span className="h-8 rounded-lg bg-white/10 text-slate-400 text-[10px] font-bold inline-flex items-center justify-center">
                                                        Habis
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* 4. Alur Produksi & Tentang Kami (Compact Mobile Cards) */}
            <div className="px-4 pt-5 space-y-5">
                <HomeProductionWorkflowSection
                    stages={companyProfile.productionStages}
                    variant="mobile"
                />

                <HomeCompanyProfileBanner
                    companyProfile={companyProfile}
                    variant="mobile"
                />
            </div>
        </div>
    );
}
