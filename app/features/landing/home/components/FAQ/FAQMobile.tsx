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
        <div className="min-h-screen w-full bg-[#0B0B0F] text-white px-4 pt-5 pb-10 font-sans">
            <div className="mx-auto max-w-lg space-y-6">
                <header className="space-y-3">
                    <Link
                        to="/"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-400 active:text-[#B4F000]"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Beranda
                    </Link>

                    <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B4F000]">
                            Pusat Bantuan FCSV
                        </p>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
                            FAQ &amp; Alur Workshop
                        </h1>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Jawaban cepat soal pemesanan custom jersey, pembayaran DP atau lunas, dan tahapan produksi di workshop.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <Link
                            to="/tracking"
                            className="min-h-[44px] px-3 rounded-xl bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                            Lacak Pesanan
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <a
                            href="#alur-produksi"
                            className="min-h-[44px] px-3 rounded-xl bg-[#14141B] border border-white/10 active:bg-white/5 text-white text-xs font-bold inline-flex items-center justify-center transition-colors"
                        >
                            Alur Workshop
                        </a>
                    </div>
                </header>

                <section aria-label="Pertanyaan Umum" className="space-y-3.5">
                    <div className="px-0.5 space-y-0.5">
                        <h2 className="text-base font-extrabold tracking-tight text-white">
                            Pertanyaan Umum
                        </h2>
                        <p className="text-xs text-slate-400">
                            Cari topik atau pilih kategori di bawah ini.
                        </p>
                    </div>

                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari pertanyaan (DP, 3XL, nomor)..."
                            className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#14141B] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B4F000] transition-colors"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center text-slate-400 active:text-white"
                                aria-label="Hapus pencarian"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {categories.map((cat) => {
                            const isActive = activeCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={cn(
                                        "min-h-[40px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors shrink-0",
                                        isActive
                                            ? "bg-[#B4F000] text-slate-950 border-[#B4F000]"
                                            : "bg-[#14141B] text-slate-300 border-white/10 active:bg-white/5",
                                    )}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="space-y-2.5">
                        {filteredFaqs.length === 0 ? (
                            <div className="rounded-2xl bg-[#14141B] border border-white/10 p-6 text-center space-y-3">
                                <p className="text-sm font-bold text-white">
                                    Pertanyaan tidak ditemukan
                                </p>
                                <p className="text-xs text-slate-400">
                                    Coba kata kunci lain atau reset filter kategori.
                                </p>
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="min-h-[44px] px-4 rounded-xl bg-[#B4F000] text-slate-950 text-xs font-extrabold"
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
                                            "rounded-2xl bg-[#14141B] border overflow-hidden transition-colors",
                                            isOpen
                                                ? "border-[#B4F000]/40"
                                                : "border-white/10",
                                        )}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleFaq(item.id)}
                                            aria-expanded={isOpen}
                                            className="w-full min-h-[52px] px-4 py-3.5 text-left flex items-center justify-between gap-3"
                                        >
                                            <span className="text-sm font-bold text-white leading-snug">
                                                {item.question}
                                            </span>
                                            <ChevronDown
                                                className={cn(
                                                    "w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200",
                                                    isOpen &&
                                                        "rotate-180 text-[#B4F000]",
                                                )}
                                            />
                                        </button>
                                        {isOpen && (
                                            <div className="px-4 pb-4 pt-0">
                                                <div className="pt-3 border-t border-white/10 text-xs sm:text-sm text-slate-300 leading-relaxed">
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

                <section
                    id="alur-produksi"
                    aria-label="Alur Produksi Pesanan di Workshop"
                    className="space-y-3 scroll-mt-20"
                >
                    <div className="px-0.5 space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B4F000]">
                            Transparansi Produksi
                        </p>
                        <h2 className="text-base font-extrabold tracking-tight text-white">
                            Alur Produksi di Workshop
                        </h2>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Estimasi pengerjaan 7-14 hari kerja setelah desain ACC. Setiap tahap dapat dipantau di menu Lacak Pesanan.
                        </p>
                    </div>

                    <ol className="rounded-2xl bg-[#14141B] border border-white/10 divide-y divide-white/10">
                        {stages.map((stage, index) => {
                            const Icon = STAGE_ICONS[index] || CheckCircle2;
                            const isLast = index === stages.length - 1;
                            return (
                                <li
                                    key={stage.step}
                                    className="p-4 flex items-start gap-3"
                                >
                                    <div
                                        className={cn(
                                            "w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 mt-0.5",
                                            isLast
                                                ? "bg-[#B4F000]/15 border-[#B4F000]/40 text-[#B4F000]"
                                                : "bg-[#0B0B0F] border-white/10 text-slate-300",
                                        )}
                                    >
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0 flex-1 space-y-1.5">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                                                    Tahap {stage.step}
                                                </span>
                                                <h3 className="text-sm font-bold text-white leading-snug">
                                                    {stage.title}
                                                </h3>
                                            </div>
                                            <span
                                                className={cn(
                                                    "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border shrink-0",
                                                    isLast
                                                        ? "bg-[#B4F000]/10 text-[#B4F000] border-[#B4F000]/30"
                                                        : "bg-[#0B0B0F] text-slate-300 border-white/10",
                                                )}
                                            >
                                                {stage.statusCode}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-400 leading-relaxed">
                                            {stage.detail}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </section>

                <section
                    aria-label="Kontak Admin Workshop"
                    className="rounded-2xl bg-[#14141B] border border-white/10 p-4 space-y-3.5"
                >
                    <div className="space-y-1">
                        <h3 className="text-base font-bold text-white">
                            Masih butuh bantuan langsung?
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Hubungi admin workshop untuk konsultasi bahan, desain, atau pesanan tim.
                        </p>
                    </div>

                    <div className="space-y-2 text-xs text-slate-300 pt-3 border-t border-white/10">
                        <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">
                                Jl. Raya Cikande Kopo, Ds. Rancasumur, Kec. Kopo, Kab. Serang, Banten 42178
                            </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>Senin - Sabtu, 08.00 - 17.00 WIB</span>
                        </div>
                    </div>

                    <a
                        href="https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%20Apparel%2C%20saya%20ingin%20bertanya%20seputar%20pemesanan%20custom%20jersey."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[48px] rounded-xl bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Chat WhatsApp Admin
                    </a>
                </section>
            </div>
        </div>
    );
}
