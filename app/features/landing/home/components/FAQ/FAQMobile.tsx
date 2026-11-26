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

export default function FAQMobile() {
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
        <div className="min-h-screen bg-[#0A0812] text-white pb-12 font-sans">
            {/* Header */}
            <section className="px-4 pt-5">
                <div className="rounded-2xl bg-[#120E1E] border border-white/10 p-5 space-y-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 active:text-[#B4F000]"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Beranda
                    </Link>

                    <div className="space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B4F000]">
                            Pusat Bantuan FCSV Apparel
                        </p>
                        <h1 className="text-2xl font-black tracking-tight text-white">
                            Bantuan, FAQ &amp; Alur Workshop
                        </h1>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            Panduan pemesanan custom jersey, pembayaran DP/Lunas, dan tahapan produksi di workshop kami.
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                        <a
                            href="#alur-produksi"
                            className="flex-1 h-11 rounded-xl border border-white/15 bg-white/5 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center"
                        >
                            Alur Workshop
                        </a>
                        <Link
                            to="/tracking"
                            className="flex-1 h-11 rounded-xl bg-[#B4F000] text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5"
                        >
                            Lacak Pesanan
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Section 1: Alur Produksi Pesanan di Workshop */}
            <section id="alur-produksi" className="px-4 py-8 space-y-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B4F000]">
                        Transparansi Produksi
                    </p>
                    <h2 className="text-xl font-black tracking-tight text-white mt-0.5">
                        Alur Produksi Pesanan di Workshop
                    </h2>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                        Estimasi pengerjaan 7-14 hari kerja setelah desain ACC. Setiap tahap dapat dipantau di menu Lacak Pesanan.
                    </p>
                </div>

                <div className="space-y-3">
                    {stages.map((stage, index) => {
                        const Icon = STAGE_ICONS[index] || CheckCircle2;
                        const isLast = index === stages.length - 1;
                        return (
                            <article
                                key={stage.step}
                                className="bg-[#120E1E] rounded-2xl border border-white/10 p-4 space-y-2.5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <div
                                            className={cn(
                                                "w-10 h-10 rounded-xl flex items-center justify-center border shrink-0",
                                                isLast
                                                    ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                                                    : "bg-purple-500/15 border-purple-400/30 text-[#B4F000]",
                                            )}
                                        >
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <span className="text-[11px] font-bold tracking-widest text-slate-400 block leading-none">
                                                TAHAP {stage.step}
                                            </span>
                                            <h3 className="text-base font-bold text-white mt-0.5">
                                                {stage.title}
                                            </h3>
                                        </div>
                                    </div>

                                    <span
                                        className={cn(
                                            "px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider border shrink-0",
                                            isLast
                                                ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                                                : "bg-white/5 text-slate-200 border-white/10",
                                        )}
                                    >
                                        {stage.statusCode}
                                    </span>
                                </div>

                                <p className="text-sm text-slate-300 leading-relaxed pt-2 border-t border-white/10">
                                    {stage.detail}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Section 2: FAQ Accordion */}
            <section className="px-4 py-4 space-y-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B4F000]">
                        Pertanyaan Umum
                    </p>
                    <h2 className="text-xl font-black tracking-tight text-white mt-0.5">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* Search Input */}
                <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari pertanyaan (DP, 3XL, nomor)..."
                        className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#120E1E] border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#B4F000] focus:ring-2 focus:ring-[#B4F000]/30"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400"
                            aria-label="Hapus pencarian"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Category Chips */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {categories.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCategory(cat.id)}
                                className={cn(
                                    "h-10 px-4 rounded-xl text-sm font-semibold whitespace-nowrap border transition-colors shrink-0",
                                    isActive
                                        ? "bg-[#B4F000] text-slate-950 border-[#B4F000] font-extrabold"
                                        : "bg-[#120E1E] text-slate-200 border-white/15",
                                )}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>

                {/* FAQ List */}
                <div className="space-y-2.5">
                    {filteredFaqs.length === 0 ? (
                        <div className="bg-[#120E1E] rounded-2xl border border-white/10 p-6 text-center space-y-3">
                            <p className="text-sm font-bold text-white">
                                Pertanyaan tidak ditemukan
                            </p>
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="h-10 px-4 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold"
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
                                        "bg-[#120E1E] rounded-2xl border overflow-hidden",
                                        isOpen ? "border-[#B4F000]/50" : "border-white/10",
                                    )}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(item.id)}
                                        aria-expanded={isOpen}
                                        className="w-full min-h-[54px] px-4 py-3.5 text-left flex items-center justify-between gap-3"
                                    >
                                        <span className="text-sm font-bold text-white leading-snug">
                                            {item.question}
                                        </span>
                                        <ChevronDown
                                            className={cn(
                                                "w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200",
                                                isOpen && "rotate-180 text-[#B4F000]",
                                            )}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="px-4 pb-4 pt-0">
                                            <div className="pt-2.5 border-t border-white/10 text-sm text-slate-300 leading-relaxed">
                                                {item.answer}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </section>

            {/* Bottom Contact Card */}
            <section className="px-4 pt-4">
                <div className="bg-[#120E1E] rounded-2xl border border-white/10 p-5 space-y-3.5">
                    <div>
                        <h3 className="text-base font-bold text-white">
                            Masih butuh bantuan langsung?
                        </h3>
                        <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                            Hubungi admin workshop untuk konsultasi bahan, desain, atau pesanan tim.
                        </p>
                    </div>

                    <div className="space-y-2 text-sm text-slate-300 pt-2.5 border-t border-white/10">
                        <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-[#B4F000] shrink-0 mt-1" />
                            <span>
                                Jl. Raya Cikande Kopo, Ds. Rancasumur, Kec. Kopo, Kab. Serang, Banten 42178
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-[#B4F000] shrink-0" />
                            <span>Senin - Sabtu, 08.00 - 17.00 WIB</span>
                        </div>
                    </div>

                    <a
                        href="https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%20Apparel%2C%20saya%20ingin%20bertanya%20seputar%20pemesanan%20custom%20jersey."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-12 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center justify-center gap-2"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Chat WhatsApp Admin
                    </a>
                </div>
            </section>
        </div>
    );
}
