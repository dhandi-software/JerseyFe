import {
    Eye,
    FileText,
    HelpCircle,
    Loader2,
    MessageCircle,
    Scissors,
    Search,
} from "lucide-react";
import type { TrackingGuideSectionProps, TrackingHeroHeaderProps } from "~/types";

export function TrackingHeroHeader({
    orderId,
    onOrderIdChange,
    loading,
    onSearch,
    variant = "desktop",
}: TrackingHeroHeaderProps) {
    if (variant === "mobile") {
        return (
            <div className="bg-gradient-to-b from-[#140E24] via-[#120E1E] to-[#0A0812] border-b border-white/10 pt-6 pb-6 px-4 relative overflow-hidden w-full">
                <div className="relative z-10 space-y-3.5 w-full">
                    <div className="inline-block bg-[#B4F000] text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                        LACAK PESANAN FCSV
                    </div>
                    <h1 className="text-2xl font-black text-white tracking-tight leading-tight">
                        Pantau Progres Jersey Custom Anda
                    </h1>
                    <p className="text-sm text-slate-300 font-medium leading-relaxed">
                        Lacak status pembuatan jersey custom FCSV secara real-time dengan memasukkan Tracking ID.
                    </p>

                    <form onSubmit={onSearch} className="w-full pt-1">
                        <div className="bg-[#0A0812] rounded-2xl border border-white/15 p-1.5 flex items-center gap-2 focus-within:ring-2 focus-within:ring-[#B4F000]/40 focus-within:border-[#B4F000] transition-all">
                            <Search className="w-4 h-4 text-slate-400 ml-2 shrink-0" />
                            <input
                                type="text"
                                value={orderId}
                                onChange={(e) => onOrderIdChange(e.target.value.toUpperCase())}
                                placeholder="Masukkan Tracking ID (JK-XXXXXX)"
                                className="flex-1 bg-transparent border-none text-white text-sm font-bold placeholder:text-slate-500 focus:outline-none focus:ring-0 px-1 uppercase tracking-wider"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                aria-label="Lacak"
                                className="h-10 px-4 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center shrink-0 active:scale-95 cursor-pointer transition-all disabled:opacity-70"
                            >
                                {loading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <span>LACAK</span>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="pt-2 w-full">
                        <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0B0814] p-2 flex items-center justify-center">
                            <img
                                src="/images/FCSV_Jersey.webp"
                                alt="FCSV Customer Support & Tracking"
                                className="w-full h-44 object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] border-b border-white/10 pt-10 pb-12 px-6 lg:px-10 relative overflow-hidden">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                <div className="lg:col-span-7 w-full min-w-0 space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#B4F000] text-slate-950 text-xs font-extrabold px-4 py-1.5 uppercase tracking-wider">
                        LACAK PESANAN FCSV
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                        Pantau Progres <span className="text-[#B4F000]">Jersey Custom</span> Anda
                    </h1>
                    <p className="text-slate-300 font-medium text-base lg:text-lg leading-relaxed max-w-2xl">
                        Lacak status progres produksi dan pengiriman jersey custom FCSV Anda secara real-time dengan memasukkan Tracking ID.
                    </p>

                    <form onSubmit={onSearch} className="w-full max-w-2xl pt-2">
                        <div className="bg-[#0A0812] rounded-2xl border border-white/15 p-2 flex items-center gap-3 w-full focus-within:ring-2 focus-within:ring-[#B4F000]/40 focus-within:border-[#B4F000] transition-all">
                            <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                            <input
                                type="text"
                                value={orderId}
                                onChange={(e) => onOrderIdChange(e.target.value.toUpperCase())}
                                placeholder="Masukkan Tracking ID (Contoh: JK-XXXXXX)..."
                                className="flex-1 bg-transparent border-none text-white text-base font-bold placeholder:text-slate-500 focus:outline-none focus:ring-0 px-2 uppercase tracking-wider"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-[#B4F000] hover:bg-[#C6FF1A] active:scale-95 transition-all text-slate-950 px-8 py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wider shrink-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                            >
                                {loading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <span>LACAK</span>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="lg:col-span-5 w-full min-w-0 flex justify-center lg:justify-end items-center relative">
                    <div className="relative w-full max-w-[460px] rounded-3xl bg-[#0B0814]/80 border border-white/10 p-4 flex items-center justify-center">
                        <img
                            src="/images/FCSV_Jersey.webp"
                            alt="FCSV Customer Support & Tracking"
                            className="w-full h-auto max-h-[340px] object-contain rounded-2xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export function TrackingGuideSection({
    stages,
    variant = "desktop",
}: TrackingGuideSectionProps) {
    if (variant === "mobile") {
        return (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300 w-full">
                <div className="bg-[#120E1E] p-5 rounded-2xl border border-white/10 w-full">
                    <div className="text-center mb-4">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#B4F000] block mb-1">
                            Panduan Singkat
                        </span>
                        <h2 className="text-xl font-black text-white tracking-tight leading-snug">
                            3 Langkah Cek Pesanan
                        </h2>
                        <p className="text-slate-300 text-sm mt-1">
                            Ketahui progres pembuatan jersey custom Anda kapan saja.
                        </p>
                    </div>

                    <div className="space-y-2.5">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-bold shrink-0">
                                <FileText size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-sm font-bold text-white">
                                        1. Cek Kode ID
                                    </h3>
                                    <span className="text-xs font-mono font-bold text-[#B4F000] bg-[#0A0812] px-2 py-0.5 rounded border border-white/10 shrink-0">
                                        JK-XXXXXX
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
                                    Lihat nomor tracking pada nota fisik atau konfirmasi chat admin FCSV.
                                </p>
                            </div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-bold shrink-0">
                                <Search size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-bold text-white">
                                    2. Masukkan ID &amp; Lacak
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
                                    Ketik kode di kolom atas lalu tekan tombol cari untuk memuat status terkini.
                                </p>
                            </div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-bold shrink-0">
                                <Eye size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-bold text-white">
                                    3. Pantau &amp; Setujui
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
                                    Tinjau foto produksi, preview desain 3D, dan konfirmasi persetujuan mockup.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#120E1E] p-5 rounded-2xl border border-white/10 w-full">
                    <div className="mb-3.5">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#B4F000] block mb-1">
                            Alur Produksi
                        </span>
                        <h3 className="text-xl font-black text-white tracking-tight">
                            6 Tahapan Pengerjaan
                        </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                        {stages.map((stage, idx) => {
                            const Icon = stage.icon;
                            return (
                                <div
                                    key={stage.id}
                                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-[#B4F000]">
                                            <Icon size={16} />
                                        </div>
                                        <span className="text-xs font-bold text-slate-400">
                                            0{idx + 1}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white leading-tight">
                                            {stage.label}
                                        </h4>
                                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                                            {stage.id === "MENUNGGU" && "Cek DP & order"}
                                            {stage.id === "DESAIN" && "Mockup 3D"}
                                            {stage.id === "LAYOUT" && "Pola ukuran"}
                                            {stage.id === "PRINT" && "Cetak sublim"}
                                            {stage.id === "FINISHING" && "Jahit & QC"}
                                            {stage.id === "SELESAI" && "Siap kirim"}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-[#120E1E] border border-purple-400/30 p-5 rounded-2xl text-white w-full space-y-4">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B4F000] block mb-1">
                            Kualitas Terjamin
                        </span>
                        <h3 className="text-lg font-black text-white tracking-tight">
                            Standar Produksi FCSV
                        </h3>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2.5 text-sm text-slate-200">
                            <span className="w-2 h-2 rounded-full bg-[#B4F000] shrink-0" />
                            <span>Kain Dryfit Premium berdaya serap tinggi</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-slate-200">
                            <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                            <span>Tinta cetak sublimasi tajam dan anti luntur</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-slate-200">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                            <span>QC inspeksi jahitan rapi dan presisi ukuran</span>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-white/10 space-y-2">
                        <a
                            href="https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%2C%20saya%20ingin%20menanyakan%20status%20pesanan%20jersey"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-11 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <MessageCircle size={16} />
                            <span>Bantuan CS via WhatsApp</span>
                        </a>
                        <a
                            href="/faq"
                            className="w-full h-11 bg-white/5 border border-white/15 hover:bg-white/10 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <span>Pusat Bantuan &amp; FAQ</span>
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500 w-full mx-auto">
            <div className="bg-[#120E1E] p-8 md:p-10 rounded-3xl border border-white/10">
                <div className="text-center w-full mb-10">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#B4F000] block mb-2">
                        Cara Kerja Sistem Pelacakan
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-black italic uppercase tracking-tight text-white">
                        3 Langkah Mudah Cek Status Jersey
                    </h2>
                    <p className="text-slate-300 text-base mt-2 leading-relaxed">
                        Pantau setiap progres produksi jersey custom Anda secara transparan dan akurat.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-7 rounded-2xl bg-[#171226] border border-white/10 hover:border-purple-400/40 transition-all flex flex-col justify-between group">
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-black group-hover:scale-105 transition-transform">
                                    <FileText size={22} />
                                </div>
                                <span className="text-3xl font-black italic text-white/15 font-mono">
                                    01
                                </span>
                            </div>
                            <h3 className="text-xl font-black uppercase italic tracking-tight text-white mb-2">
                                Cek ID Pesanan
                            </h3>
                            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                                Dapatkan kode tracking berformat{" "}
                                <span className="font-mono font-bold text-[#B4F000]">JK-XXXXXX</span>{" "}
                                yang tercantum pada nota pemesanan atau konfirmasi pesan WhatsApp Anda.
                            </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-[#B4F000]" />
                            Format kode resmi FCSV
                        </div>
                    </div>

                    <div className="p-7 rounded-2xl bg-[#171226] border border-white/10 hover:border-purple-400/40 transition-all flex flex-col justify-between group">
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-black group-hover:scale-105 transition-transform">
                                    <Search size={22} />
                                </div>
                                <span className="text-3xl font-black italic text-white/15 font-mono">
                                    02
                                </span>
                            </div>
                            <h3 className="text-xl font-black uppercase italic tracking-tight text-white mb-2">
                                Ketik &amp; Cari
                            </h3>
                            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                                Ketikkan ID pesanan pada kolom pencarian di atas, lalu klik tombol{" "}
                                <strong className="text-white">Lacak</strong> untuk memuat data pengerjaan terkini.
                            </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-purple-400" />
                            Pencarian instan real-time
                        </div>
                    </div>

                    <div className="p-7 rounded-2xl bg-[#171226] border border-white/10 hover:border-purple-400/40 transition-all flex flex-col justify-between group">
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-black group-hover:scale-105 transition-transform">
                                    <Eye size={22} />
                                </div>
                                <span className="text-3xl font-black italic text-white/15 font-mono">
                                    03
                                </span>
                            </div>
                            <h3 className="text-xl font-black uppercase italic tracking-tight text-white mb-2">
                                Pantau &amp; Setujui
                            </h3>
                            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                                Lihat status tahapan pengerjaan, tinjau mockup desain 3D, ajukan revisi, atau konfirmasi persetujuan desain langsung di halaman ini.
                            </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            Fitur approval mandiri
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#120E1E] p-8 md:p-10 rounded-3xl border border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8 pb-6 border-b border-white/10">
                    <div className="md:col-span-7">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#B4F000] block mb-2">
                            Alur Workshop FCSV
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black italic uppercase tracking-tight text-white">
                            6 Tahap Produksi Jersey Custom
                        </h2>
                    </div>
                    <div className="md:col-span-5 md:text-right">
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            Setiap pesanan melewati standar operasional ketat untuk menjamin presisi warna, ukuran, dan kenyamanan kain saat digunakan bertanding.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {stages.map((stage, idx) => {
                        const Icon = stage.icon;
                        return (
                            <div
                                key={stage.id}
                                className="p-6 rounded-2xl bg-[#171226] border border-white/10 hover:border-purple-400/40 transition-all flex items-start gap-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center shrink-0 text-[#B4F000]">
                                    <Icon size={20} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-950 bg-[#B4F000] px-2.5 py-0.5 rounded-full font-mono">
                                            Tahap 0{idx + 1}
                                        </span>
                                        <h4 className="text-base font-black text-white uppercase italic">
                                            {stage.label}
                                        </h4>
                                    </div>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {stage.id === "MENUNGGU" &&
                                            "Verifikasi kelengkapan DP dan daftar pemain oleh tim admin."}
                                        {stage.id === "DESAIN" &&
                                            "Pembuatan mockup visual jersey 3D dan proses approval customer."}
                                        {stage.id === "LAYOUT" &&
                                            "Penataan file pola potong, nomor punggung, dan size chart jersey."}
                                        {stage.id === "PRINT" &&
                                            "Pencetakan tinta sublimasi berkualitas tinggi ke atas kain jersey."}
                                        {stage.id === "FINISHING" &&
                                            "Proses penjahitan presisi, obras, pembersihan benang, dan QC."}
                                        {stage.id === "SELESAI" &&
                                            "Pengepakan eksklusif siap diambil di workshop atau dikirimkan."}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-gradient-to-br from-[#1A1230] to-[#120E1E] border border-purple-400/30 p-8 md:p-10 rounded-3xl text-white relative overflow-hidden flex flex-col justify-between">
                    <div className="relative z-10 space-y-4">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#B4F000]">
                            Standar Produksi Terpercaya
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black italic uppercase tracking-tight">
                            Komitmen Kualitas FCSV Apparel
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                            <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                                <div className="text-[#B4F000] font-black text-2xl mb-1">100%</div>
                                <div className="text-sm font-bold text-white uppercase">
                                    Kain Original
                                </div>
                                <div className="text-sm text-slate-300 mt-1">
                                    Dryfit Milano, Brazil, &amp; Serena premium.
                                </div>
                            </div>
                            <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                                <div className="text-purple-300 font-black text-2xl mb-1">
                                    HD Print
                                </div>
                                <div className="text-sm font-bold text-white uppercase">
                                    Tinta Anti Luntur
                                </div>
                                <div className="text-sm text-slate-300 mt-1">
                                    Warna tajam beresolusi tinggi dan tahan cuci.
                                </div>
                            </div>
                            <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                                <div className="text-emerald-300 font-black text-2xl mb-1">
                                    QC Ketat
                                </div>
                                <div className="text-sm font-bold text-white uppercase">
                                    Jahitan Rapi
                                </div>
                                <div className="text-sm text-slate-300 mt-1">
                                    Pemeriksaan detail ukuran sebelum dikemas.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
                        <Scissors size={240} />
                    </div>
                </div>

                <div className="bg-[#120E1E] p-8 md:p-10 rounded-3xl border border-white/10 flex flex-col justify-between">
                    <div>
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/30 text-[#B4F000] flex items-center justify-center font-black mb-4">
                            <HelpCircle size={24} />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-white mb-2">
                            Lupa ID Pesanan?
                        </h3>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            Jika Anda kehilangan nota atau membutuhkan konfirmasi status pesanan, tim layanan pelanggan kami siap membantu memeriksa data Anda.
                        </p>
                    </div>

                    <div className="mt-8 space-y-3">
                        <a
                            href="https://wa.me/6285892720034?text=Halo%20Admin%20FCSV%2C%20saya%20ingin%20menanyakan%20status%20pesanan%20jersey"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 font-extrabold uppercase text-sm tracking-wider py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
                        >
                            <MessageCircle size={18} />
                            Bantuan WhatsApp
                        </a>
                        <a
                            href="/faq"
                            className="w-full bg-white/5 border border-white/15 hover:bg-white/10 text-white font-bold uppercase text-sm tracking-wider py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors"
                        >
                            Bantuan &amp; FAQ
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
