import { Link } from "react-router";
import {
    ArrowLeft,
    ChevronRight,
    Clock,
    Facebook,
    Instagram,
    Mail,
    MapPin,
    MessageCircle,
    Send,
    Twitter,
} from "lucide-react";
import { SOCIAL_LINKS } from "~/config/socialLinks";
import { useContact } from "~/hooks/useContact";

export function ContactMobile() {
    const { form, submitted, companyInfo, updateField, handleSubmit } =
        useContact();

    return (
        <div className="min-h-screen w-full bg-[#0B0B0F] text-white px-4 pt-5 pb-10 font-sans">
            <div className="mx-auto max-w-lg space-y-5">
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
                            Layanan Pelanggan
                        </p>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
                            Hubungi Kami
                        </h1>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Konsultasi bahan dryfit, desain jersey tim, atau penawaran kerja sama langsung dengan admin FCSV.
                        </p>
                    </div>
                </header>

                <section
                    aria-label="Kanal Kontak Utama"
                    className="rounded-2xl bg-[#14141B] border border-white/10 divide-y divide-white/10 overflow-hidden"
                >
                    <a
                        href={companyInfo.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3.5 p-4 min-h-[68px] active:bg-white/5 transition-colors"
                    >
                        <div className="w-10 h-10 rounded-xl bg-[#B4F000]/15 border border-[#B4F000]/30 text-[#B4F000] flex items-center justify-center shrink-0">
                            <MessageCircle className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                                {companyInfo.contactPersonLabel}
                            </span>
                            <span className="text-sm font-bold text-white block mt-0.5">
                                {companyInfo.whatsappDisplay}
                            </span>
                            <span className="text-xs text-slate-400 block">
                                WhatsApp chat respons cepat
                            </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </a>

                    <a
                        href={companyInfo.emailHref}
                        className="flex items-center gap-3.5 p-4 min-h-[68px] active:bg-white/5 transition-colors"
                    >
                        <div className="w-10 h-10 rounded-xl bg-[#0B0B0F] border border-white/10 text-slate-300 flex items-center justify-center shrink-0">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                                Surel Resmi
                            </span>
                            <span className="text-sm font-bold text-white block mt-0.5 break-all">
                                {companyInfo.email}
                            </span>
                            <span className="text-xs text-slate-400 block">
                                Penawaran &amp; kerja sama bisnis
                            </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </a>

                    <div className="flex items-start gap-3.5 p-4">
                        <div className="w-10 h-10 rounded-xl bg-[#0B0B0F] border border-white/10 text-slate-300 flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                                Jam Operasional
                            </span>
                            <span className="text-sm font-bold text-white block mt-0.5">
                                {companyInfo.operationalHours}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-start gap-3.5 p-4">
                        <div className="w-10 h-10 rounded-xl bg-[#0B0B0F] border border-white/10 text-slate-300 flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                                Alamat Workshop
                            </span>
                            <p className="text-xs text-slate-200 leading-relaxed mt-0.5">
                                {companyInfo.workshopAddress}
                            </p>
                        </div>
                    </div>
                </section>

                <section
                    aria-label="Formulir Kirim Pesan"
                    className="rounded-2xl bg-[#14141B] border border-white/10 p-4 space-y-4"
                >
                    <div className="space-y-1">
                        <h2 className="text-base font-extrabold text-white tracking-tight">
                            Kirim Pesan via WhatsApp
                        </h2>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Isi form berikut, pesan akan otomatis terformat dan terbuka di WhatsApp.
                        </p>
                    </div>

                    {submitted && (
                        <div
                            role="status"
                            className="p-3.5 rounded-xl bg-[#B4F000]/10 border border-[#B4F000]/30 text-[#B4F000] text-xs font-semibold leading-relaxed"
                        >
                            Pesan Anda sudah disiapkan. Mengalihkan ke WhatsApp admin FCSV...
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                        <div className="space-y-1.5">
                            <label
                                htmlFor="contact-name"
                                className="text-xs font-semibold text-slate-300 block"
                            >
                                Nama Lengkap
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) =>
                                    updateField("name", e.target.value)
                                }
                                placeholder="Contoh: Budi Santoso"
                                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0B0F] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B4F000] transition-colors"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label
                                htmlFor="contact-email"
                                className="text-xs font-semibold text-slate-300 block"
                            >
                                Alamat Surel
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                required
                                value={form.email}
                                onChange={(e) =>
                                    updateField("email", e.target.value)
                                }
                                placeholder="Contoh: budi@gmail.com"
                                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0B0F] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B4F000] transition-colors"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label
                                htmlFor="contact-subject"
                                className="text-xs font-semibold text-slate-300 block"
                            >
                                Subjek Pesan{" "}
                                <span className="text-slate-500 font-normal">
                                    (opsional)
                                </span>
                            </label>
                            <input
                                id="contact-subject"
                                type="text"
                                value={form.subject}
                                onChange={(e) =>
                                    updateField("subject", e.target.value)
                                }
                                placeholder="Contoh: Tanya Desain / Bahan Baju"
                                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0B0F] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B4F000] transition-colors"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label
                                htmlFor="contact-message"
                                className="text-xs font-semibold text-slate-300 block"
                            >
                                Isi Pesan
                            </label>
                            <textarea
                                id="contact-message"
                                required
                                rows={4}
                                value={form.message}
                                onChange={(e) =>
                                    updateField("message", e.target.value)
                                }
                                placeholder="Tuliskan kebutuhan jersey tim, perkiraan jumlah, atau pertanyaan Anda..."
                                className="w-full p-3.5 rounded-xl bg-[#0B0B0F] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B4F000] transition-colors resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full min-h-[48px] px-4 rounded-xl bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                            <Send className="w-4 h-4" />
                            Kirim Pesan Sekarang
                        </button>
                    </form>
                </section>

                <section
                    aria-label="Media Sosial FCSV"
                    className="rounded-2xl bg-[#14141B] border border-white/10 p-4 space-y-3"
                >
                    <div className="space-y-0.5">
                        <h2 className="text-sm font-bold text-white">
                            Media Sosial Resmi
                        </h2>
                        <p className="text-xs text-slate-400">
                            Update katalog bahan dan hasil produksi terbaru kami.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <a
                            href={SOCIAL_LINKS.instagram.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram FCSV Apparel"
                            className="min-h-[44px] px-3 rounded-xl bg-[#0B0B0F] border border-white/10 active:border-[#B4F000]/40 text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                            <Instagram className="w-4 h-4 text-slate-400" />
                            Instagram
                        </a>
                        <a
                            href={SOCIAL_LINKS.tiktok.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok FCSV Apparel"
                            className="min-h-[44px] px-3 rounded-xl bg-[#0B0B0F] border border-white/10 active:border-[#B4F000]/40 text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                            TikTok
                        </a>
                        <a
                            href={SOCIAL_LINKS.facebook.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook FCSV Apparel"
                            className="min-h-[44px] px-3 rounded-xl bg-[#0B0B0F] border border-white/10 active:border-[#B4F000]/40 text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                            <Facebook className="w-4 h-4 text-slate-400" />
                            Facebook
                        </a>
                        <a
                            href={SOCIAL_LINKS.twitter.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Twitter FCSV Apparel"
                            className="min-h-[44px] px-3 rounded-xl bg-[#0B0B0F] border border-white/10 active:border-[#B4F000]/40 text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                            <Twitter className="w-4 h-4 text-slate-400" />
                            Twitter / X
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
}
