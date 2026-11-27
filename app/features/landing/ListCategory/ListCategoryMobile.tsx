import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router";
import {
    ArrowLeft,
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

const CATALOG_MOBILE_PAGE_SIZE = 6;

export function ListCategoryMobile() {
    const [searchParams] = useSearchParams();
    const listTopRef = useRef<HTMLDivElement | null>(null);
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
        minPriceInput,
        maxPriceInput,
    ]);

    const activeFilterCount =
        (onlyAvailable ? 1 : 0) +
        (onlyFeatured ? 1 : 0) +
        selectedCategories.length +
        selectedMaterials.length;

    const handlePageChange = (action: () => void) => {
        action();
        listTopRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <div className="min-h-screen w-full bg-[#0B0B0F] text-white px-4 pt-5 pb-12 font-sans">
            <div className="mx-auto max-w-lg space-y-4">
                <header className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                        <Link
                            to="/"
                            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-400 active:text-[#B4F000]"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Kembali ke Beranda
                        </Link>

                        <Link
                            to="/customer/custom-jersey"
                            aria-label="Keranjang pemesanan"
                            className="min-h-[40px] px-3 rounded-xl bg-[#14141B] border border-white/10 active:border-[#B4F000]/40 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                        >
                            <ShoppingCart className="w-4 h-4 text-[#B4F000]" />
                            <span className="tabular-nums">{totalCount}</span>
                        </Link>
                    </div>

                    <div className="space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B4F000]">
                            Katalog Resmi FCSV
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                            <h1 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
                                Koleksi Jersey
                            </h1>
                            <span className="px-2 py-0.5 rounded-lg bg-[#14141B] border border-white/10 text-[#B4F000] text-xs font-bold tabular-nums">
                                {loading ? "..." : `${allCatalogItems.length} Item`}
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Pilih bahan dryfit &amp; model jersey custom untuk tim Anda.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                        <div className="relative flex-1 min-w-0">
                            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                type="text"
                                aria-label="Cari bahan atau model jersey"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari bahan atau jersey..."
                                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#14141B] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B4F000] transition-colors"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    aria-label="Hapus pencarian"
                                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-slate-400 active:text-white"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setMobileFilterOpen((prev) => !prev)
                            }
                            aria-expanded={mobileFilterOpen}
                            className={cn(
                                "h-11 px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors",
                                mobileFilterOpen || activeFilterCount > 0
                                    ? "bg-[#14141B] border-[#B4F000]/50 text-[#B4F000]"
                                    : "bg-[#14141B] border-white/10 text-slate-200",
                            )}
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            <span>Filter</span>
                            {activeFilterCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-md bg-[#B4F000] text-slate-950 text-[10px] font-extrabold tabular-nums">
                                    {activeFilterCount}
                                </span>
                            )}
                            <ChevronDown
                                className={cn(
                                    "w-3.5 h-3.5 transition-transform",
                                    mobileFilterOpen && "rotate-180",
                                )}
                            />
                        </button>
                    </div>

                    {categoryFilterOptions.length > 0 && (
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className={cn(
                                    "min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors shrink-0",
                                    selectedCategories.length === 0 &&
                                        activeFilterCount === 0
                                        ? "bg-[#B4F000] text-slate-950 border-[#B4F000]"
                                        : "bg-[#14141B] text-slate-300 border-white/10",
                                )}
                            >
                                Semua
                            </button>
                            {categoryFilterOptions.map((opt) => {
                                const isActive = selectedCategories.includes(
                                    opt.label,
                                );
                                return (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() =>
                                            handleToggleCategoryCheckbox(
                                                opt.label,
                                            )
                                        }
                                        className={cn(
                                            "min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors shrink-0",
                                            isActive
                                                ? "bg-[#B4F000] text-slate-950 border-[#B4F000]"
                                                : "bg-[#14141B] text-slate-300 border-white/10",
                                        )}
                                    >
                                        {opt.label} ({opt.count})
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </header>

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

                <div ref={listTopRef} className="scroll-mt-20 space-y-4">
                    {loading ? (
                        <div className="grid grid-cols-1 gap-3.5">
                            {[1, 2, 3, 4].map((n) => (
                                <div
                                    key={n}
                                    className="h-[340px] rounded-2xl bg-[#14141B] border border-white/10 p-4 flex flex-col justify-between animate-pulse"
                                >
                                    <div className="aspect-[4/3] w-full bg-white/5 rounded-xl" />
                                    <div className="space-y-2.5">
                                        <div className="h-5 w-3/4 bg-white/10 rounded" />
                                        <div className="h-11 w-full bg-white/10 rounded-xl" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="bg-[#14141B] border border-white/10 rounded-2xl p-6 text-center space-y-3">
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
                        <div className="bg-[#14141B] border border-dashed border-white/15 rounded-2xl p-8 text-center space-y-3">
                            <PackageOpen className="w-9 h-9 text-slate-400 mx-auto" />
                            <h2 className="text-base font-bold text-white">
                                Belum Ada Produk Katalog
                            </h2>
                            <p className="text-xs text-slate-400">
                                Produk akan tampil otomatis setelah admin menambahkannya.
                            </p>
                        </div>
                    ) : filteredCatalogItems.length === 0 ? (
                        <div className="bg-[#14141B] border border-white/10 rounded-2xl p-6 text-center space-y-3">
                            <PackageSearch className="w-8 h-8 text-slate-400 mx-auto" />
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
                            <div className="flex items-center justify-between gap-2 px-0.5 text-xs text-slate-400">
                                <span className="tabular-nums">
                                    Menampilkan{" "}
                                    <strong className="text-white font-semibold">
                                        {pagination.startItem}-
                                        {pagination.endItem}
                                    </strong>{" "}
                                    dari {pagination.totalItems} produk
                                </span>
                                {(activeFilterCount > 0 || searchQuery) && (
                                    <button
                                        type="button"
                                        onClick={handleResetFilters}
                                        className="text-xs font-bold text-[#B4F000] active:underline"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-3.5">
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
                                        onToggleWishlist={handleToggleWishlist}
                                        variant="mobile"
                                    />
                                ))}
                            </div>

                            {pagination.totalPages > 1 && (
                                <nav
                                    aria-label="Navigasi halaman katalog"
                                    className="rounded-2xl border border-white/10 bg-[#14141B] p-3 space-y-2.5"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handlePageChange(
                                                    pagination.prevPage,
                                                )
                                            }
                                            disabled={!pagination.hasPrev}
                                            className="min-h-[44px] px-3.5 rounded-xl border border-white/10 bg-[#0B0B0F] text-xs font-bold text-white inline-flex items-center gap-1 disabled:opacity-35 transition-colors"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                            <span>Prev</span>
                                        </button>

                                        <span className="text-xs font-bold text-slate-300 tabular-nums">
                                            Halaman {pagination.currentPage} /{" "}
                                            {pagination.totalPages}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handlePageChange(
                                                    pagination.nextPage,
                                                )
                                            }
                                            disabled={!pagination.hasNext}
                                            className="min-h-[44px] px-3.5 rounded-xl border border-white/10 bg-[#0B0B0F] text-xs font-bold text-white inline-flex items-center gap-1 disabled:opacity-35 transition-colors"
                                        >
                                            <span>Next</span>
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-center gap-1.5 flex-wrap pt-2 border-t border-white/10">
                                        {pagination.pages.map((token, idx) =>
                                            token === "ellipsis" ? (
                                                <span
                                                    key={`ellipsis-${idx}`}
                                                    className="px-1.5 text-xs text-slate-500"
                                                >
                                                    ...
                                                </span>
                                            ) : (
                                                <button
                                                    key={token}
                                                    type="button"
                                                    onClick={() =>
                                                        handlePageChange(() =>
                                                            pagination.goToPage(
                                                                token,
                                                            ),
                                                        )
                                                    }
                                                    aria-current={
                                                        token ===
                                                        pagination.currentPage
                                                            ? "page"
                                                            : undefined
                                                    }
                                                    className={cn(
                                                        "min-w-[36px] h-9 px-2 rounded-lg text-xs font-bold tabular-nums transition-colors",
                                                        token ===
                                                            pagination.currentPage
                                                            ? "bg-[#B4F000] text-slate-950 font-extrabold"
                                                            : "bg-[#0B0B0F] text-slate-300 border border-white/10 active:border-[#B4F000]/40",
                                                    )}
                                                >
                                                    {token}
                                                </button>
                                            ),
                                        )}
                                    </div>
                                </nav>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
