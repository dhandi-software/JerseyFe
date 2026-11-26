import { useState } from "react";
import {
    Mail,
    MapPin,
    MessageSquare,
    Clock,
    Instagram,
    Facebook,
    Twitter,
    Share2,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { SOCIAL_LINKS } from "~/config/socialLinks";

export function ContactDesktop() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [subject, setSubject] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !message) return;

        const waNumber = "6285892720034";
        const formattedMsg = `Halo FCSV, saya ${name} (${email}).\nSubjek: ${subject || "Tanya FCSV"}\n\nPesan:\n${message}`;
        window.open(
            `https://wa.me/${waNumber}?text=${encodeURIComponent(formattedMsg)}`,
            "_blank",
        );

        setSubmitted(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <div className="w-full min-h-[calc(100vh-120px)] bg-[#0A0812] text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-10 font-sans">
            <div className="w-full flex flex-col gap-10">
                <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] p-6 sm:p-8 lg:p-10 text-center flex flex-col items-center gap-3">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#B4F000]">
                        Layanan Pelanggan FCSV Apparel
                    </span>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight italic uppercase">
                        Hubungi <span className="text-[#B4F000]">Kami</span>
                    </h1>
                    <div className="w-16 h-1.5 bg-[#B4F000] rounded-full" />
                    <p className="text-slate-300 font-medium mt-1 text-sm sm:text-base max-w-2xl leading-relaxed">
                        Ada pertanyaan atau ingin berkonsultasi tentang desain jersey impianmu? Kami siap melayani Anda sepenuh hati.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
                        <div className="flex flex-col gap-5">
                            <div className="p-6 bg-[#120E1E] rounded-3xl border border-white/10 flex items-start gap-4 transition-all hover:-translate-y-0.5 hover:border-purple-400/40">
                                <div className="p-3.5 bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 rounded-2xl shrink-0">
                                    <MessageSquare className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">
                                        Admin FCSV
                                    </h3>
                                    <span className="text-lg sm:text-xl font-extrabold text-white block mt-1">
                                        +62 858-9272-0034
                                    </span>
                                    <p className="text-sm text-slate-300 mt-1">
                                        WhatsApp chat respons cepat.
                                    </p>
                                    <a
                                        href="https://wa.me/6285892720034"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-extrabold text-[#B4F000] hover:underline uppercase tracking-wider inline-block mt-3"
                                    >
                                        Chat Sekarang &rarr;
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 bg-[#120E1E] rounded-3xl border border-white/10 flex items-start gap-4 transition-all hover:-translate-y-0.5 hover:border-purple-400/40">
                                <div className="p-3.5 bg-purple-500/15 border border-purple-400/25 text-purple-300 rounded-2xl shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">
                                        Surel Resmi
                                    </h3>
                                    <span className="text-lg sm:text-xl font-extrabold text-white block mt-1 break-all">
                                        support@fcsvjersey.id
                                    </span>
                                    <p className="text-sm text-slate-300 mt-1">
                                        Kirimkan penawaran atau kerjasama bisnis.
                                    </p>
                                    <a
                                        href="mailto:support@fcsvjersey.id"
                                        className="text-sm font-extrabold text-[#B4F000] hover:underline uppercase tracking-wider inline-block mt-3"
                                    >
                                        Kirim Surel &rarr;
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 bg-[#120E1E] rounded-3xl border border-white/10 flex items-start gap-4 transition-all hover:-translate-y-0.5 hover:border-purple-400/40">
                                <div className="p-3.5 bg-[#B4F000]/15 border border-[#B4F000]/30 text-[#B4F000] rounded-2xl shrink-0">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">
                                        Jam Operasional
                                    </h3>
                                    <span className="text-lg sm:text-xl font-extrabold text-white block mt-1">
                                        Setiap Hari
                                    </span>
                                    <p className="text-sm text-slate-300 mt-1">
                                        Pukul 08:00 WIB - 21:00 WIB
                                    </p>
                                </div>
                            </div>

                            <div className="p-6 bg-[#120E1E] rounded-3xl border border-white/10 flex items-start gap-4 transition-all hover:-translate-y-0.5 hover:border-purple-400/40">
                                <div className="p-3.5 bg-purple-500/15 border border-purple-400/25 text-purple-300 rounded-2xl shrink-0">
                                    <Share2 className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">
                                        Kanal Social Media
                                    </h3>
                                    <p className="text-sm text-slate-300 mt-1">
                                        Ikuti update katalog dan promo terbaru kami di akun social media resmi.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3.5">
                                        <a
                                            href={SOCIAL_LINKS.instagram.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Instagram FCSV Apparel"
                                            className="social-media-link inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#B4F000]/50 hover:text-[#B4F000] text-slate-200 text-xs sm:text-sm font-bold transition-colors"
                                        >
                                            <Instagram className="w-4 h-4" />
                                            <span>Instagram</span>
                                        </a>
                                        <a
                                            href={SOCIAL_LINKS.tiktok.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="TikTok FCSV Apparel"
                                            className="social-media-link inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#B4F000]/50 hover:text-[#B4F000] text-slate-200 text-xs sm:text-sm font-bold transition-colors"
                                        >
                                            <span>TikTok</span>
                                        </a>
                                        <a
                                            href={SOCIAL_LINKS.facebook.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Facebook FCSV Apparel"
                                            className="social-media-link inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#B4F000]/50 hover:text-[#B4F000] text-slate-200 text-xs sm:text-sm font-bold transition-colors"
                                        >
                                            <Facebook className="w-4 h-4" />
                                            <span>Facebook</span>
                                        </a>
                                        <a
                                            href={SOCIAL_LINKS.twitter.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Twitter FCSV Apparel"
                                            className="social-media-link inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#B4F000]/50 hover:text-[#B4F000] text-slate-200 text-xs sm:text-sm font-bold transition-colors"
                                        >
                                            <Twitter className="w-4 h-4" />
                                            <span>Twitter / X</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-gradient-to-r from-[#1A1230] to-[#120E1E] border border-purple-400/30 text-white rounded-3xl flex items-start gap-4">
                            <div className="p-3 bg-[#B4F000]/15 border border-[#B4F000]/30 rounded-2xl text-[#B4F000] shrink-0 mt-0.5">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-[#B4F000] uppercase tracking-widest leading-none mb-2">
                                    Alamat Studio
                                </h3>
                                <p className="text-sm sm:text-base font-bold leading-relaxed text-white">
                                    FCSV Custom Jersey Studio
                                    <br />
                                    Jl. Raya Kampus Bayu No. 45, Jakarta, Indonesia
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 bg-[#120E1E] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                        <div className="mb-6">
                            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight italic uppercase">
                                Kirim Pesan
                            </h2>
                            <p className="text-slate-300 text-sm sm:text-base mt-1.5">
                                Isi formulir berikut dan kirimkan langsung via WhatsApp.
                            </p>
                        </div>

                        {submitted && (
                            <div className="mb-6 p-4 bg-emerald-500/15 border border-emerald-400/30 rounded-2xl text-emerald-200 text-sm font-semibold">
                                Terima kasih! Pesan Anda telah disiapkan. Mengalihkan Anda ke WhatsApp chat...
                            </div>
                        )}

                        <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Contoh: Budi Santoso"
                                        className="w-full h-12 px-4 bg-[#0A0812] border border-white/15 rounded-2xl text-sm sm:text-base font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#B4F000]/40 focus:border-[#B4F000] transition-all"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                                        Alamat Surel
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Contoh: budi@gmail.com"
                                        className="w-full h-12 px-4 bg-[#0A0812] border border-white/15 rounded-2xl text-sm sm:text-base font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#B4F000]/40 focus:border-[#B4F000] transition-all"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                                    Subjek Pesan
                                </label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="Contoh: Tanya Desain / Bahan Baju"
                                    className="w-full h-12 px-4 bg-[#0A0812] border border-white/15 rounded-2xl text-sm sm:text-base font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#B4F000]/40 focus:border-[#B4F000] transition-all"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                                    Isi Pesan
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Tuliskan pesan atau konsultasi jersey Anda secara detail..."
                                    className="w-full p-4 bg-[#0A0812] border border-white/15 rounded-2xl text-sm sm:text-base font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#B4F000]/40 focus:border-[#B4F000] transition-all resize-none min-h-[140px]"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-14 rounded-2xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm sm:text-base font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                            >
                                <span>Kirim Pesan Sekarang</span>
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
