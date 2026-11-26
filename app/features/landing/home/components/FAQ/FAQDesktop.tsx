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
        <div className="min-h-screen bg-[#0A0812] text-white font-sans">
            {/* Hero Header */}
            <section className="w-full px-6 lg:px-10 pt-8">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] p-6 sm:p-8 lg:p-10">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-[#B4F000] transition-colors mb-5"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Beranda
                    </Link>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div className="max-w-3xl space-y-2.5">
                            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B4F000]">
                                Pusat Bantuan FCSV Apparel
                            </p>
                            <h1 className="text-3xl lg:text-4xl font-black tracking-tight text-white">
                                Bantuan, FAQ &amp; Alur Produksi Workshop
                            </h1>
                            <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
                                Panduan lengkap pemesanan custom jersey, pembayaran DP &amp; pelunasan,
                                hingga tahapan produksi dari desain sampai siap kirim di workshop kami.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <a
                                href="#alur-produksi"
                                className="min-h-[48px] px-5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
                            >
                                Lihat Alur Workshop
                            </a>
                            <Link
                                to="/tracking"
                                className="min-h-[48px] px-6 rounded-full bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
                            >
                                Lacak Pesanan
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 1: Alur Produksi Pesanan di Workshop */}
            <section id="alur-produksi" className="w-full px-6 lg:px-10 py-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B4F000] mb-1.5">
                            Transparansi Produksi
                        </p>
                        <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-white">
                            Alur Produksi Pesanan di Workshop
                        </h2>
                        <p className="text-sm lg:text-base text-slate-300 mt-1.5 max-w-2xl">
                            Setiap tahapan di bawah ini terhubung langsung dengan status pada menu{" "}
                            <span className="font-bold text-white">Lacak Pesanan</span>, sehingga
                            Anda bisa memantau progres jersey tim secara real-time.
                        </p>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#120E1E] border border-white/10 text-sm font-semibold text-slate-200 shrink-0">
                        <Clock className="w-4 h-4 text-[#B4F000]" />
                        Estimasi 7-14 Hari Kerja (Setelah ACC Desain)
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {stages.map((stage, index) => {
                        const Icon = STAGE_ICONS[index] || CheckCircle2;
                        const isLast = index === stages.length - 1;
                        return (
                            <article
                                key={stage.step}
                                className="bg-[#120E1E] rounded-2xl border border-white/10 p-6 flex flex-col justify-between gap-4 hover:border-purple-400/40 transition-colors"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={cn(
                                                    "w-11 h-11 rounded-xl flex items-center justify-center border",
                                                    isLast
                                                        ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                                                        : "bg-purple-500/15 border-purple-400/30 text-[#B4F000]",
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
                                                "px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider border",
                                                isLast
                                                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                                                    : "bg-white/5 text-slate-200 border-white/10",
                                            )}
                                        >
                                            {stage.statusCode}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-white">
                                            {stage.title}
                                        </h3>
                                        <p className="text-sm font-medium text-purple-300 mt-1">
                                            {stage.summary}
                                        </p>
                                    </div>

                                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed pt-3 border-t border-white/10">
                                        {stage.detail}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Section 2: FAQ Interaktif */}
            <section className="w-full px-6 lg:px-10 pb-16">
                <div className="border-t border-white/10 pt-12">
                    <div className="mb-8">
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B4F000] mb-1.5">
                            Pertanyaan Umum
                        </p>
                        <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-white">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Sidebar: Search, Categories & Direct Contact */}
                        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                            <div className="bg-[#120E1E] rounded-3xl border border-white/10 p-5 space-y-4">
                                <div className="relative">
                                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Cari pertanyaan (misal: DP, 3XL, nomor)..."
                                        className="w-full h-12 pl-10 pr-9 rounded-2xl bg-[#0A0812] border border-white/15 text-sm sm:text-[15px] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#B4F000] focus:ring-2 focus:ring-[#B4F000]/30 transition-all"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchQuery("")}
                                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-white cursor-pointer"
                                            aria-label="Hapus pencarian"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-1">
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
                                                    "w-full text-left px-4 py-3 rounded-xl text-sm sm:text-[15px] font-semibold transition-colors cursor-pointer flex items-center justify-between",
                                                    isActive
                                                        ? "bg-[#B4F000] text-slate-950 font-extrabold"
                                                        : "text-slate-200 hover:bg-white/5 hover:text-white",
                                                )}
                                            >
                                                <span>{cat.label}</span>
                                                {isActive && (
                                                    <span className="w-2 h-2 rounded-full bg-slate-950" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Workshop Help Card */}
                            <div className="bg-[#120E1E] rounded-3xl border border-white/10 p-6 space-y-4">
                                <div>
                                    <h3 className="text-base font-bold text-white">
                                        Masih ada pertanyaan lain?
                                    </h3>
                                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                                        Konsultasikan pilihan kain, desain tim, atau estimasi harga langsung dengan admin workshop kami.
                                    </p>
                                </div>

                                <div className="space-y-2.5 text-sm text-slate-300 pt-3 border-t border-white/10">
                                    <div className="flex items-start gap-2.5">
                                        <MapPin className="w-4 h-4 text-[#B4F000] shrink-0 mt-1" />
                                        <span>
                                            Jl. Raya Cikande Kopo, Ds. Rancasumur, Kec. Kopo, Kab. Serang, Banten 42178
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Clock className="w-4 h-4 text-[#B4F000] shrink-0" />
                                        <span>Senin - Sabtu, 08.00 - 17.00 WIB</span>
                                    </div>
                                </div>

                                <a
                                    href="https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%20Apparel%2C%20saya%20ingin%20bertanya%20seputar%20pemesanan%20custom%20jersey."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full h-12 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Chat WhatsApp Admin
                                </a>
                            </div>
                        </aside>

                        {/* Right Column: Accordion List */}
                        <div className="lg:col-span-8 space-y-3.5">
                            {filteredFaqs.length === 0 ? (
                                <div className="bg-[#120E1E] rounded-3xl border border-white/10 p-10 text-center space-y-3">
                                    <p className="text-base font-bold text-white">
                                        Pertanyaan tidak ditemukan
                                    </p>
                                    <p className="text-sm text-slate-300">
                                        Coba gunakan kata kunci lain atau pilih kategori &ldquo;Semua Topik&rdquo;.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="h-11 px-5 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold cursor-pointer transition-colors"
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
                                                "bg-[#120E1E] rounded-2xl border transition-colors",
                                                isOpen
                                                    ? "border-[#B4F000]/50"
                                                    : "border-white/10 hover:border-purple-400/40",
                                            )}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => toggleFaq(item.id)}
                                                aria-expanded={isOpen}
                                                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                                            >
                                                <span className="text-base lg:text-lg font-bold text-white">
                                                    {item.question}
                                                </span>
                                                <ChevronDown
                                                    className={cn(
                                                        "w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200",
                                                        isOpen && "rotate-180 text-[#B4F000]",
                                                    )}
                                                />
                                            </button>

                                            {isOpen && (
                                                <div className="px-6 pb-5 pt-0">
                                                    <div className="pt-3.5 border-t border-white/10 text-sm sm:text-base text-slate-300 leading-relaxed">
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
