import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import {
    Search,
    ShoppingCart,
    RotateCcw,
    AlertCircle,
    PackageSearch,
    PackageOpen,
    ChevronLeft,
    ChevronRight,
    MoreHorizontal,
    X,
} from "lucide-react";
import { cn } from "~/lib/utils";
import { useHomeCatalog } from "~/hooks";
import { usePagination } from "~/hooks/usePagination";
import { useCart } from "~/context/CartContext";
import {
    HomeCatalogFilterSidebar,
    HomeCatalogProductCard,
} from "~/features/landing/home/components/Home/CatalogHome";

const CATALOG_DESKTOP_PAGE_SIZE = 12;

export function ListCategoryDesktop() {
    const [searchParams] = useSearchParams();
    const { totalCount } = useCart();
    const {
        categoryFilterOptions,
        materialFilterOptions,
        allCatalogItems,
        filteredCatalogItems,
        loading,
        error,
        selectedCategories,
        selectedMaterials,
        onlyAvailable,
        onlyFeatured,
        searchQuery,
        minPriceInput,
        maxPriceInput,
        addedCartIds,
        setSearchQuery,
        setMinPriceInput,
        setMaxPriceInput,
        setOnlyAvailable,
        setOnlyFeatured,
        handleToggleCategoryCheckbox,
        handleToggleMaterialCheckbox,
        handleResetFilters,
        handleAddToCart,
        handleToggleWishlist,
        isProductInWishlist,
        fetchProducts,
    } = useHomeCatalog();

    const urlQuery = searchParams.get("q") || "";
    useEffect(() => {
        if (urlQuery) {
            setSearchQuery(urlQuery);
        }
    }, [urlQuery, setSearchQuery]);

    const pagination = usePagination(
        filteredCatalogItems,
        CATALOG_DESKTOP_PAGE_SIZE,
    );

    useEffect(() => {
        pagination.resetPage();
    }, [
        searchQuery,
        selectedCategories,
        selectedMaterials,
        onlyAvailable,
        onlyFeatured,
    ]);

    const hasActiveFilters =
        onlyAvailable ||
        onlyFeatured ||
        selectedCategories.length > 0 ||
        selectedMaterials.length > 0 ||
        searchQuery.trim().length > 0;

    return (
        <div className="min-h-[calc(100vh-120px)] bg-[#0A0812] text-white py-8 px-6 lg:px-10 font-sans w-full">
            <div className="w-full flex flex-col gap-7">
                {/* Catalog Header */}
                <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] px-6 py-6 lg:px-8 lg:py-7">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 p-2 flex items-center justify-center shrink-0">
                                <img
                                    src="/images/FCSV.png"
                                    alt="FCSV Apparel Indonesia"
                                    className="h-7 w-auto object-contain"
                                />
                            </div>
                            <div>
                                <div className="flex items-baseline gap-2.5 flex-wrap">
                                    <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight">
                                        Katalog Produk FCSV
                                    </h1>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#B4F000] text-slate-950 text-xs font-extrabold">
                                        {loading
                                            ? "..."
                                            : `${allCatalogItems.length} Produk`}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-300 mt-1">
                                    Jelajahi pilihan bahan dan model jersey custom berkualitas produksi workshop FCSV Apparel Indonesia.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <div className="relative w-full sm:w-80">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="search"
                                    aria-label="Cari bahan atau model jersey"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Cari bahan atau model jersey..."
                                    className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-[#0A0812]/80 border border-white/15 text-sm font-medium text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:border-[#B4F000]"
                                />
                            </div>

                            <Link
                                to="/customer/custom-jersey"
                                className="min-h-[46px] px-4 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                            >
                                <ShoppingCart className="w-4 h-4" />
                                <span>{totalCount} Item</span>
                            </Link>
                        </div>
                    </div>

                    {/* Active Filter Chips */}
                    {hasActiveFilters && (
                        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-slate-400 mr-1">
                                Filter aktif:
                            </span>
                            {onlyAvailable && (
                                <button
                                    type="button"
                                    onClick={() => setOnlyAvailable(false)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/25 cursor-pointer"
                                >
                                    <span>Ready Stock</span>
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                            {onlyFeatured && (
                                <button
                                    type="button"
                                    onClick={() => setOnlyFeatured(false)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-semibold hover:bg-purple-500/30 cursor-pointer"
                                >
                                    <span>Produk Unggulan</span>
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                            {selectedCategories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() =>
                                        handleToggleCategoryCheckbox(cat)
                                    }
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B4F000]/15 border border-[#B4F000]/40 text-[#B4F000] text-xs font-semibold hover:bg-[#B4F000]/25 cursor-pointer"
                                >
                                    <span>{cat}</span>
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            ))}
                            {selectedMaterials.map((mat) => (
                                <button
                                    key={mat}
                                    type="button"
                                    onClick={() =>
                                        handleToggleMaterialCheckbox(mat)
                                    }
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-semibold hover:bg-purple-500/30 cursor-pointer"
                                >
                                    <span>{mat}</span>
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            ))}
                            {searchQuery.trim() && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold hover:bg-white/15 cursor-pointer"
                                >
                                    <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="ml-auto text-xs font-bold text-slate-300 hover:text-[#B4F000] inline-flex items-center gap-1 cursor-pointer"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Reset Semua</span>
                            </button>
                        </div>
                    )}
                </header>

                {/* Main Content: Sidebar + Responsive Product Grid */}
                <div className="flex flex-col lg:flex-row items-start gap-6 w-full min-w-0">
                    <HomeCatalogFilterSidebar
                        totalMatched={filteredCatalogItems.length}
                        onlyAvailable={onlyAvailable}
                        onToggleOnlyAvailable={() =>
                            setOnlyAvailable((prev) => !prev)
                        }
                        onlyFeatured={onlyFeatured}
                        onToggleOnlyFeatured={() =>
                            setOnlyFeatured((prev) => !prev)
                        }
                        categoryOptions={categoryFilterOptions}
                        selectedCategories={selectedCategories}
                        onToggleCategory={handleToggleCategoryCheckbox}
                        materialOptions={materialFilterOptions}
                        selectedMaterials={selectedMaterials}
                        onToggleMaterial={handleToggleMaterialCheckbox}
                        minPriceInput={minPriceInput}
                        maxPriceInput={maxPriceInput}
                        onMinPriceChange={setMinPriceInput}
                        onMaxPriceChange={setMaxPriceInput}
                        onResetFilters={handleResetFilters}
                        variant="desktop"
                    />

                    <div className="flex-1 w-full min-w-0 space-y-6">
                        {loading ? (
                            <div className="space-y-3">
                                <p className="text-sm font-medium text-slate-400">
                                    Memuat katalog produk FCSV...
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                        <div
                                            key={n}
                                            className="h-[390px] rounded-2xl bg-[#120E1E] border border-white/10 p-4 flex flex-col justify-between animate-pulse"
                                        >
                                            <div className="aspect-[4/3] w-full bg-white/5 rounded-xl" />
                                            <div className="space-y-3">
                                                <div className="h-5 w-3/4 bg-white/10 rounded" />
                                                <div className="h-4 w-1/2 bg-white/5 rounded" />
                                                <div className="grid grid-cols-2 gap-2.5">
                                                    <div className="h-11 bg-white/10 rounded-xl" />
                                                    <div className="h-11 bg-[#B4F000]/20 rounded-xl" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : error ? (
                            <div className="bg-[#120E1E] border border-rose-500/30 rounded-3xl p-12 text-center space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-400 flex items-center justify-center mx-auto">
                                    <AlertCircle className="w-6 h-6" />
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-lg font-bold text-white">
                                        Gagal Memuat Katalog Produk
                                    </h2>
                                    <p className="text-sm text-slate-400 max-w-md mx-auto">
                                        {error}. Silakan coba muat ulang untuk mengambil daftar terbaru.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={fetchProducts}
                                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    <span>Muat Ulang Katalog</span>
                                </button>
                            </div>
                        ) : allCatalogItems.length === 0 ? (
                            <div className="bg-[#120E1E] border border-dashed border-white/15 rounded-3xl p-12 text-center space-y-4">
                                <div className="w-14 h-14 rounded-2xl bg-purple-500/15 text-[#B4F000] flex items-center justify-center mx-auto">
                                    <PackageOpen className="w-7 h-7" />
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-lg font-extrabold text-white">
                                        Belum Ada Produk Katalog
                                    </h2>
                                    <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                                        Produk jersey akan tampil otomatis di sini setelah admin menambahkannya melalui panel manajemen bahan.
                                    </p>
                                </div>
                            </div>
                        ) : filteredCatalogItems.length === 0 ? (
                            <div className="bg-[#120E1E] border border-white/10 rounded-3xl p-12 text-center space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-[#B4F000] flex items-center justify-center mx-auto">
                                    <PackageSearch className="w-6 h-6" />
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-lg font-bold text-white">
                                        Tidak Ada Produk yang Cocok
                                    </h2>
                                    <p className="text-sm text-slate-400 max-w-md mx-auto">
                                        Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh koleksi jersey FCSV.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    <span>Reset Semua Filter</span>
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                    {pagination.paginatedItems.map((item) => (
                                        <HomeCatalogProductCard
                                            key={item.id}
                                            item={item}
                                            isAddedToCart={Boolean(
                                                addedCartIds[item.id],
                                            )}
                                            isWishlisted={isProductInWishlist(
                                                item.id,
                                            )}
                                            onAddToCart={handleAddToCart}
                                            onToggleWishlist={
                                                handleToggleWishlist
                                            }
                                            variant="desktop"
                                        />
                                    ))}
                                </div>

                                {/* Dark Pagination */}
                                {pagination.totalPages > 1 && (
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#120E1E] px-5 py-4">
                                        <p className="text-sm text-slate-400">
                                            Menampilkan{" "}
                                            <span className="font-bold text-white">
                                                {pagination.startItem}-
                                                {pagination.endItem}
                                            </span>{" "}
                                            dari{" "}
                                            <span className="font-bold text-white">
                                                {pagination.totalItems}
                                            </span>{" "}
                                            produk
                                        </p>

                                        <nav
                                            aria-label="Navigasi halaman katalog"
                                            className="flex items-center gap-1.5"
                                        >
                                            <button
                                                type="button"
                                                onClick={pagination.prevPage}
                                                disabled={!pagination.hasPrev}
                                                aria-label="Halaman sebelumnya"
                                                className="inline-flex h-10 px-3 items-center gap-1 rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                            >
                                                <ChevronLeft className="w-4 h-4" />
                                                <span>Sebelumnya</span>
                                            </button>

                                            {pagination.pages.map(
                                                (token, idx) =>
                                                    token === "ellipsis" ? (
                                                        <span
                                                            key={`e-${idx}`}
                                                            aria-hidden="true"
                                                            className="w-9 h-10 inline-flex items-center justify-center text-slate-500"
                                                        >
                                                            <MoreHorizontal className="w-4 h-4" />
                                                        </span>
                                                    ) : (
                                                        <button
                                                            key={`p-${token}`}
                                                            type="button"
                                                            onClick={() =>
                                                                pagination.goToPage(
                                                                    token,
                                                                )
                                                            }
                                                            aria-current={
                                                                token ===
                                                                pagination.currentPage
                                                                    ? "page"
                                                                    : undefined
                                                            }
                                                            className={cn(
                                                                "h-10 min-w-10 px-3 rounded-xl border text-sm font-bold transition-colors cursor-pointer",
                                                                token ===
                                                                    pagination.currentPage
                                                                    ? "bg-[#B4F000] border-[#B4F000] text-slate-950"
                                                                    : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10",
                                                            )}
                                                        >
                                                            {token}
                                                        </button>
                                                    ),
                                            )}

                                            <button
                                                type="button"
                                                onClick={pagination.nextPage}
                                                disabled={!pagination.hasNext}
                                                aria-label="Halaman berikutnya"
                                                className="inline-flex h-10 px-3 items-center gap-1 rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                            >
                                                <span>Berikutnya</span>
                                                <ChevronRight className="w-4 h-4" />
                                            </button>
                                        </nav>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
