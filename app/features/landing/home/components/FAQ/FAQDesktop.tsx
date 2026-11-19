import { Link } from "react-router";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    ClipboardCheck,
    Clock,
    Layers,
    MapPin,
    MessageCircle,
    PackageCheck,
    Palette,
    Printer,
    Scissors,
    Search,
    X,
} from "lucide-react";
import { cn } from "~/lib/utils";
import { useFaq } from "~/hooks/useFaq";

const STAGE_ICONS = [
    ClipboardCheck,
    Palette,
    Layers,
    Printer,
    Scissors,
    PackageCheck,
];

export default function FAQDesktop() {
    const {
        categories,
        stages,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        openFaqId,
        toggleFaq,
        filteredFaqs,
        resetFilters,
    } = useFaq();

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-slate-900">
            {/* Hero Header */}
            <section className="bg-white border-b border-slate-200/80">
                <div className="container mx-auto max-w-7xl px-6 py-10">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-[#D25026] transition-colors mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Beranda
                    </Link>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div className="max-w-2xl space-y-2.5">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D25026]">
                                Pusat Bantuan FCSV Apparel
                            </p>
                            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
                                Bantuan, FAQ &amp; Alur Produksi Workshop
                            </h1>
                            <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
                                Panduan lengkap pemesanan custom jersey, pembayaran DP &amp; pelunasan,
                                hingga tahapan produksi dari desain sampai siap kirim di workshop kami.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                            <a
                                href="#alur-produksi"
                                className="h-11 px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center gap-2 transition-colors"
                            >
                                Lihat Alur Workshop
                            </a>
                            <Link
                                to="/tracking"
                                className="h-11 px-5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
                            >
                                Lacak Pesanan
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 1: Alur Produksi Pesanan di Workshop */}
            <section id="alur-produksi" className="container mx-auto max-w-7xl px-6 py-14">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D25026] mb-1.5">
                            Transparansi Produksi
                        </p>
                        <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-950">
                            Alur Produksi Pesanan di Workshop
                        </h2>
                        <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                            Setiap tahapan di bawah ini terhubung langsung dengan status pada menu{" "}
                            <span className="font-semibold text-slate-900">Lacak Pesanan</span>, sehingga
                            Anda bisa memantau progres jersey tim secara real-time.
                        </p>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shrink-0">
                        <Clock className="w-4 h-4 text-[#D25026]" />
                        Estimasi 7–14 Hari Kerja (Setelah ACC Desain)
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {stages.map((stage, index) => {
                        const Icon = STAGE_ICONS[index] || CheckCircle2;
                        const isLast = index === stages.length - 1;
                        return (
                            <article
                                key={stage.step}
                                className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={cn(
                                                    "w-10 h-10 rounded-xl flex items-center justify-center border",
                                                    isLast
                                                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                                        : "bg-orange-50/70 border-orange-200/80 text-[#D25026]"
                                                )}
                                            >
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-extrabold tracking-widest text-slate-400">
                                                TAHAP {stage.step}
                                            </span>
                                        </div>

                                        <span
                                            className={cn(
                                                "px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border",
                                                isLast
                                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                    : "bg-slate-50 text-slate-700 border-slate-200"
                                            )}
                                        >
                                            {stage.statusCode}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-base font-bold text-slate-950">
                                            {stage.title}
                                        </h3>
                                        <p className="text-xs font-medium text-slate-500 mt-1">
                                            {stage.summary}
                                        </p>
                                    </div>

                                    <p className="text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                                        {stage.detail}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Section 2: FAQ Interaktif */}
            <section className="container mx-auto max-w-7xl px-6 pb-16">
                <div className="border-t border-slate-200/80 pt-14">
                    <div className="mb-8">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D25026] mb-1.5">
                            Pertanyaan Umum
                        </p>
                        <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-950">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Sidebar: Search, Categories & Direct Contact */}
                        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
                                <div className="relative">
                                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Cari pertanyaan (misal: DP, 3XL, nomor)..."
                                        className="w-full h-11 pl-10 pr-9 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#D25026] focus:ring-2 focus:ring-[#D25026]/15 transition-all"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchQuery("")}
                                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
                                            aria-label="Hapus pencarian"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 pb-1">
                                        Kategori Topik
                                    </p>
                                    {categories.map((cat) => {
                                        const isActive = activeCategory === cat.id;
                                        return (
                                            <button
                                                key={cat.id}
                                                type="button"
                                                onClick={() => setActiveCategory(cat.id)}
                                                className={cn(
                                                    "w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between",
                                                    isActive
                                                        ? "bg-slate-950 text-white"
                                                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                                )}
                                            >
                                                <span>{cat.label}</span>
                                                {isActive && (
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#D25026]" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Workshop Help Card */}
                            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-950">
                                        Masih ada pertanyaan lain?
                                    </h3>
                                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                        Konsultasikan pilihan kain, desain tim, atau estimasi harga langsung dengan admin workshop kami.
                                    </p>
                                </div>

                                <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                                    <div className="flex items-start gap-2">
                                        <MapPin className="w-4 h-4 text-[#D25026] shrink-0 mt-0.5" />
                                        <span>
                                            Jl. Raya Cikande Kopo, Ds. Rancasumur, Kec. Kopo, Kab. Serang, Banten 42178
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-[#D25026] shrink-0" />
                                        <span>Senin – Sabtu, 08.00 – 17.00 WIB</span>
                                    </div>
                                </div>

                                <a
                                    href="https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%20Apparel%2C%20saya%20ingin%20bertanya%20seputar%20pemesanan%20custom%20jersey."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full h-11 rounded-xl bg-[#D25026] hover:bg-[#B8411B] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Chat WhatsApp Admin
                                </a>
                            </div>
                        </aside>

                        {/* Right Column: Accordion List */}
                        <div className="lg:col-span-8 space-y-3">
                            {filteredFaqs.length === 0 ? (
                                <div className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center space-y-3">
                                    <p className="text-sm font-bold text-slate-900">
                                        Pertanyaan tidak ditemukan
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Coba gunakan kata kunci lain atau pilih kategori &ldquo;Semua Topik&rdquo;.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="h-9 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                    >
                                        Reset Pencarian
                                    </button>
                                </div>
                            ) : (
                                filteredFaqs.map((item) => {
                                    const isOpen = openFaqId === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            className={cn(
                                                "bg-white rounded-2xl border transition-colors",
                                                isOpen
                                                    ? "border-slate-300"
                                                    : "border-slate-200/90 hover:border-slate-300"
                                            )}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => toggleFaq(item.id)}
                                                aria-expanded={isOpen}
                                                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                                            >
                                                <span className="text-sm lg:text-base font-bold text-slate-900">
                                                    {item.question}
                                                </span>
                                                <ChevronDown
                                                    className={cn(
                                                        "w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200",
                                                        isOpen && "rotate-180 text-[#D25026]"
                                                    )}
                                                />
                                            </button>

                                            {isOpen && (
                                                <div className="px-6 pb-5 pt-0">
                                                    <div className="pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                                                        {item.answer}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
