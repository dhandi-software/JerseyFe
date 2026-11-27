import { useEffect } from "react";
import { useLocation } from "react-router";
import {
    Search,
    SlidersHorizontal,
    RotateCcw,
    AlertCircle,
    PackageSearch,
    PackageOpen,
    ChevronDown,
} from "lucide-react";
import { cn } from "~/lib/utils";
import { useHomeCatalog } from "~/hooks";
import {
    HomeHeroBannerSection,
    HomeCompanyProfileBanner,
    HomeProductionWorkflowSection,
    HomeCategoryStripSection,
    HomeCatalogFilterSidebar,
    HomeCatalogProductCard,
} from "~/features/landing/home/components/Home/CatalogHome";

export function HomeMobile() {
    const {
        companyProfile,
        categoriesStrip,
        categoryFilterOptions,
        materialFilterOptions,
        allCatalogItems,
        filteredCatalogItems,
        loading,
        error,
        activeCategoryStrip,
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
        handleSelectCategoryStrip,
        handleToggleCategoryCheckbox,
        handleToggleMaterialCheckbox,
        handleResetFilters,
        handleAddToCart,
        handleToggleWishlist,
        isProductInWishlist,
        fetchProducts,
    } = useHomeCatalog();

    const scrollToCatalog = () => {
        const el = document.getElementById("katalog-produk");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const scrollToAbout = () => {
        const el = document.getElementById("tentang-kami");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const location = useLocation();

    useEffect(() => {
        if (typeof window === "undefined" || !location.hash) return;
        const targetId = location.hash.replace("#", "");
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    }, [location.hash]);

    return (
        <div className="w-full bg-[#0A0812] text-white min-h-screen pb-10 font-sans overflow-x-hidden">
            <HomeHeroBannerSection
                companyProfile={companyProfile}
                totalProducts={allCatalogItems.length}
                variant="mobile"
                onScrollToCatalog={scrollToCatalog}
                onScrollToAbout={scrollToAbout}
            />

            <div className="px-4 pt-5 space-y-6">
                <HomeCategoryStripSection
                    categories={categoriesStrip}
                    activeCategoryId={activeCategoryStrip}
                    onSelectCategory={handleSelectCategoryStrip}
                    variant="mobile"
                />

                <HomeProductionWorkflowSection
                    stages={companyProfile.productionStages}
                    variant="mobile"
                />

                <section
                    id="katalog-produk"
                aria-label="Katalog Produk FCSV"
                className="space-y-4 scroll-mt-20"
            >
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-lg font-extrabold text-white tracking-tight">
                            Total Katalog Produk
                        </h2>
                        <span className="text-lg font-black text-[#B4F000]">
                            {allCatalogItems.length}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileFilterOpen((prev) => !prev)}
                        className="min-h-[40px] px-3 rounded-xl bg-[#120E1E] border border-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                    >
                        <SlidersHorizontal className="w-4 h-4 text-[#B4F000]" />
                        <span>Filter</span>
                        <ChevronDown
                            className={cn(
                                "w-4 h-4 transition-transform",
                                mobileFilterOpen && "rotate-180",
                            )}
                        />
                    </button>
                </div>

                <div className="relative w-full">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        aria-label="Cari bahan atau model jersey"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari bahan atau model jersey..."
                        className="w-full min-h-[42px] pl-10 pr-4 rounded-xl bg-[#120E1E] border border-white/15 text-xs font-medium text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:border-[#B4F000]"
                    />
                </div>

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

                {loading ? (
                    <div className="space-y-3">
                        <p className="text-xs font-medium text-slate-400">
                            Memuat daftar produk katalog yang diunggah admin...
                        </p>
                        <div className="grid grid-cols-1 gap-4">
                            {[1, 2, 3].map((n) => (
                                <div
                                    key={n}
                                    className="h-[340px] rounded-3xl bg-[#120E1E] border border-white/10 p-5 flex flex-col justify-between animate-pulse"
                                >
                                    <div className="h-40 w-full bg-white/5 rounded-2xl" />
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div className="h-11 bg-white/10 rounded-xl" />
                                        <div className="h-11 bg-[#B4F000]/20 rounded-xl" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : error ? (
                    <div className="bg-[#120E1E] border border-rose-500/30 rounded-3xl p-6 text-center space-y-3">
                        <div className="w-11 h-11 rounded-2xl bg-rose-500/15 text-rose-400 flex items-center justify-center mx-auto">
                            <AlertCircle className="w-5 h-5" />
                        </div>
                        <h3 className="text-sm font-bold text-white">
                            Gagal Memuat Katalog Produk
                        </h3>
                        <p className="text-xs text-slate-400">
                            {error}. Silakan coba muat ulang.
                        </p>
                        <button
                            type="button"
                            onClick={fetchProducts}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            <RotateCcw className="w-4 h-4" />
                            <span>Muat Ulang</span>
                        </button>
                    </div>
                ) : allCatalogItems.length === 0 ? (
                    <div className="bg-[#120E1E] border border-dashed border-white/15 rounded-3xl p-8 text-center space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-[#B4F000] flex items-center justify-center mx-auto">
                            <PackageOpen className="w-6 h-6" />
                        </div>
                        <h3 className="text-base font-extrabold text-white">
                            Belum Ada Produk Katalog
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Saat ini belum ada produk atau bahan jersey yang dibuat oleh admin. Produk akan tampil secara otomatis setelah admin menambahkannya.
                        </p>
                    </div>
                ) : filteredCatalogItems.length === 0 ? (
                    <div className="bg-[#120E1E] border border-white/10 rounded-3xl p-6 text-center space-y-3">
                        <div className="w-11 h-11 rounded-2xl bg-purple-500/15 text-[#B4F000] flex items-center justify-center mx-auto">
                            <PackageSearch className="w-5 h-5" />
                        </div>
                        <h3 className="text-sm font-bold text-white">
                            Tidak Ada Produk yang Sesuai Filter
                        </h3>
                        <p className="text-xs text-slate-400">
                            Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh koleksi.
                        </p>
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            <RotateCcw className="w-4 h-4" />
                            <span>Reset Semua Filter</span>
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {filteredCatalogItems.map((item) => (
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
                )}
            </section>

            <HomeCompanyProfileBanner
                companyProfile={companyProfile}
                variant="mobile"
            />
            </div>
        </div>
    );
}
