import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import {
    Search,
    SlidersHorizontal,
    ChevronDown,
    ShoppingCart,
    RotateCcw,
    AlertCircle,
    PackageSearch,
    PackageOpen,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { cn } from "~/lib/utils";
import { useHomeCatalog } from "~/hooks";
import { usePagination } from "~/hooks/usePagination";
import { useCart } from "~/context/CartContext";
import {
    HomeCatalogFilterSidebar,
    HomeCatalogProductCard,
} from "~/features/landing/home/components/Home/CatalogHome";

const CATALOG_MOBILE_PAGE_SIZE = 8;

export function ListCategoryMobile() {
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
        mobileFilterOpen,
        addedCartIds,
        setSearchQuery,
        setMinPriceInput,
        setMaxPriceInput,
        setOnlyAvailable,
        setOnlyFeatured,
        setMobileFilterOpen,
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
        CATALOG_MOBILE_PAGE_SIZE,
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

    const activeFilterCount =
        (onlyAvailable ? 1 : 0) +
        (onlyFeatured ? 1 : 0) +
        selectedCategories.length +
        selectedMaterials.length;

    return (
        <div className="min-h-screen bg-[#0A0812] text-white px-4 py-5 font-sans flex flex-col gap-5 pb-14">
            {/* Mobile Catalog Header */}
            <header className="rounded-2xl border border-white/10 bg-[#120E1E] p-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h1 className="text-xl font-black text-white tracking-tight">
                                Katalog Produk
                            </h1>
                            <span className="px-2 py-0.5 rounded-full bg-[#B4F000] text-slate-950 text-xs font-extrabold">
                                {loading ? "..." : allCatalogItems.length}
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                            Koleksi bahan &amp; jersey custom FCSV Apparel
                        </p>
                    </div>

                    <Link
                        to="/customer/custom-jersey"
                        aria-label="Keranjang pemesanan"
                        className="min-h-[42px] px-3.5 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        <span>{totalCount}</span>
                    </Link>
                </div>

                {/* Search + Collapsible Filter Trigger */}
                <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="search"
                            aria-label="Cari bahan atau model jersey"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari bahan atau model jersey..."
                            className="w-full min-h-[44px] pl-10 pr-3 rounded-xl bg-[#0A0812] border border-white/15 text-sm text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileFilterOpen((prev) => !prev)}
                        aria-expanded={mobileFilterOpen}
                        className={cn(
                            "min-h-[44px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors",
                            mobileFilterOpen || activeFilterCount > 0
                                ? "bg-purple-600/25 border-[#B4F000]/60 text-white"
                                : "bg-[#0A0812] border-white/15 text-slate-200",
                        )}
                    >
                        <SlidersHorizontal className="w-4 h-4 text-[#B4F000]" />
                        <span>Filter</span>
                        {activeFilterCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#B4F000] text-slate-950 text-[10px] font-black">
                                {activeFilterCount}
                            </span>
                        )}
                        <ChevronDown
                            className={cn(
                                "w-4 h-4 transition-transform",
                                mobileFilterOpen && "rotate-180",
                            )}
                        />
                    </button>
                </div>
            </header>

            {/* Collapsible Filter Panel */}
            {mobileFilterOpen && (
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
                    variant="mobile"
                />
            )}

            {/* Content States */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((n) => (
                        <div
                            key={n}
                            className="h-[360px] rounded-2xl bg-[#120E1E] border border-white/10 p-4 flex flex-col justify-between animate-pulse"
                        >
                            <div className="aspect-[4/3] w-full bg-white/5 rounded-xl" />
                            <div className="space-y-2.5">
                                <div className="h-5 w-3/4 bg-white/10 rounded" />
                                <div className="h-11 w-full bg-[#B4F000]/20 rounded-xl" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : error ? (
                <div className="bg-[#120E1E] border border-rose-500/30 rounded-2xl p-6 text-center space-y-3">
                    <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
                    <h2 className="text-base font-bold text-white">
                        Gagal Memuat Katalog
                    </h2>
                    <p className="text-xs text-slate-400">{error}</p>
                    <button
                        type="button"
                        onClick={fetchProducts}
                        className="min-h-[44px] px-4 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                        <RotateCcw className="w-4 h-4" />
                        <span>Muat Ulang</span>
                    </button>
                </div>
            ) : allCatalogItems.length === 0 ? (
                <div className="bg-[#120E1E] border border-dashed border-white/15 rounded-2xl p-8 text-center space-y-3">
                    <PackageOpen className="w-9 h-9 text-[#B4F000] mx-auto" />
                    <h2 className="text-base font-bold text-white">
                        Belum Ada Produk Katalog
                    </h2>
                    <p className="text-xs text-slate-400">
                        Produk akan tampil otomatis setelah admin menambahkannya.
                    </p>
                </div>
            ) : filteredCatalogItems.length === 0 ? (
                <div className="bg-[#120E1E] border border-white/10 rounded-2xl p-6 text-center space-y-3">
                    <PackageSearch className="w-8 h-8 text-[#B4F000] mx-auto" />
                    <h2 className="text-base font-bold text-white">
                        Produk Tidak Ditemukan
                    </h2>
                    <p className="text-xs text-slate-400">
                        Coba ubah pencarian atau reset filter untuk melihat semua koleksi.
                    </p>
                    <button
                        type="button"
                        onClick={handleResetFilters}
                        className="min-h-[44px] px-4 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset Filter</span>
                    </button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {pagination.paginatedItems.map((item) => (
                            <HomeCatalogProductCard
                                key={item.id}
                                item={item}
                                isAddedToCart={Boolean(addedCartIds[item.id])}
                                isWishlisted={isProductInWishlist(item.id)}
                                onAddToCart={handleAddToCart}
                                onToggleWishlist={handleToggleWishlist}
                                variant="mobile"
                            />
                        ))}
                    </div>

                    {pagination.totalPages > 1 && (
                        <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#120E1E] px-4 py-3">
                            <button
                                type="button"
                                onClick={pagination.prevPage}
                                disabled={!pagination.hasPrev}
                                className="min-h-[40px] px-3 rounded-xl border border-white/15 bg-white/5 text-xs font-bold text-white inline-flex items-center gap-1 disabled:opacity-40"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                <span>Prev</span>
                            </button>
                            <span className="text-xs font-semibold text-slate-300">
                                Hal {pagination.currentPage} /{" "}
                                {pagination.totalPages}
                            </span>
                            <button
                                type="button"
                                onClick={pagination.nextPage}
                                disabled={!pagination.hasNext}
                                className="min-h-[40px] px-3 rounded-xl border border-white/15 bg-white/5 text-xs font-bold text-white inline-flex items-center gap-1 disabled:opacity-40"
                            >
                                <span>Next</span>
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
