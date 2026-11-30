import { Link } from "react-router";
import {
    Clock,
    Facebook,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Twitter,
} from "lucide-react";
import { useFooter } from "~/hooks";
import type { FooterSocialItem } from "~/types";

function renderSocialIcon(id: FooterSocialItem["id"]) {
    if (id === "instagram") return <Instagram className="w-4 h-4" />;
    if (id === "facebook") return <Facebook className="w-4 h-4" />;
    return <Twitter className="w-4 h-4" />;
}

export default function NewFooter({ isMobile = false }: { isMobile?: boolean }) {
    const {
        contactInfo,
        pageLinks,
        serviceLinks,
        serviceTags,
        socialLinks,
        handleFooterLinkClick,
    } = useFooter();

    return (
        <footer
            aria-label="Informasi Perusahaan & Navigasi FCSV Apparel Indonesia"
            className="relative overflow-hidden w-full bg-[#0B0B0F] border-t border-white/10 font-sans text-slate-300"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 300 180"
                fill="none"
                className="hidden md:block pointer-events-none select-none absolute bottom-0 right-0 w-64 lg:w-72 h-auto opacity-60"
            >
                <polygon points="110,180 265,0 300,0 155,180" fill="#7C3AED" fillOpacity="0.35" />
                <polygon points="180,180 300,45 300,115 242,180" fill="#B4F000" fillOpacity="0.75" />
            </svg>

            <div className={isMobile ? "relative z-10 w-full px-4 pt-8 pb-24 space-y-6" : "relative z-10 w-full px-6 lg:px-10 py-12 space-y-10"}>
                <div
                    className={
                        isMobile
                            ? "flex flex-col gap-6"
                            : "grid grid-cols-1 lg:grid-cols-[4.5fr_4fr_3.5fr] gap-8 lg:gap-10 items-start"
                    }
                >
                    <div className="space-y-4 min-w-0">
                        <Link
                            to="/"
                            onClick={() => handleFooterLinkClick("/")}
                            className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            <div
                                data-logo-box="true"
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 p-2 flex items-center justify-center shrink-0"
                            >
                                <img
                                    src="/images/FCSV.png"
                                    alt="Logo FCSV Apparel Indonesia"
                                    className="h-7 w-auto object-contain"
                                />
                            </div>
                            <div>
                                <p className="text-lg font-extrabold text-white tracking-tight leading-tight">
                                    {contactInfo.companyName}
                                </p>
                                <p className="text-sm font-semibold text-[#B4F000]">
                                    {contactInfo.tagline}
                                </p>
                            </div>
                        </Link>

                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[540px]">
                            {contactInfo.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-0.5">
                            {serviceTags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-[13px] font-semibold text-slate-200"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="pt-1 space-y-2.5">
                            <p className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
                                Kanal Media Sosial Resmi
                            </p>
                            <div className="flex items-center gap-2.5">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.id}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.ariaLabel}
                                        className="min-w-[44px] min-h-[44px] px-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#B4F000]/50 hover:bg-white/10 text-slate-100 hover:text-[#B4F000] inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                    >
                                        {renderSocialIcon(social.id)}
                                        <span className="hidden sm:inline">
                                            {social.name}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 sm:gap-8 min-w-0">
                        <nav aria-label="Menu Navigasi Utama" className="space-y-3">
                            <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-white">
                                Menu Halaman
                            </h2>
                            <ul className="space-y-1.5">
                                {pageLinks.map((item) => (
                                    <li key={item.to}>
                                        <Link
                                            to={item.to}
                                            onClick={() =>
                                                handleFooterLinkClick(item.to)
                                            }
                                            className="min-h-[38px] py-1.5 inline-flex items-center text-sm sm:text-[15px] font-medium text-slate-300 hover:text-[#B4F000] transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <nav
                            aria-label="Layanan Pemesanan & Bantuan"
                            className="space-y-3"
                        >
                            <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-white">
                                Layanan Pelanggan
                            </h2>
                            <ul className="space-y-1.5">
                                {serviceLinks.map((item) => (
                                    <li key={item.to}>
                                        <Link
                                            to={item.to}
                                            onClick={() =>
                                                handleFooterLinkClick(item.to)
                                            }
                                            className="min-h-[38px] py-1.5 inline-flex items-center text-sm sm:text-[15px] font-medium text-slate-300 hover:text-[#B4F000] transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className={isMobile ? "rounded-2xl border border-white/10 bg-[#14141B] p-4 space-y-4 min-w-0" : "rounded-2xl border border-white/10 bg-[#14141B] p-6 space-y-4 min-w-0"}>
                        <div className="space-y-1">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B4F000]">
                                Hubungi Admin &amp; Workshop
                            </h2>
                            <p className="text-sm sm:text-base font-bold text-white">
                                Konsultasi Bahan, Desain &amp; Pemesanan Tim
                            </p>
                        </div>

                        <dl className="space-y-3 text-xs sm:text-sm text-slate-200">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-[#B4F000] shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                    <dt className="font-bold text-white">
                                        Lokasi Workshop
                                    </dt>
                                    <dd className="text-slate-300 leading-relaxed mt-0.5 break-words">
                                        {contactInfo.workshopAddress}
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Clock className="w-4 h-4 text-[#B4F000] shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                    <dt className="font-bold text-white">
                                        Jam Operasional
                                    </dt>
                                    <dd className="text-slate-300 mt-0.5">
                                        {contactInfo.operationalHours}
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Phone className="w-4 h-4 text-[#B4F000] shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                    <dt className="font-bold text-white">
                                        WhatsApp Admin
                                    </dt>
                                    <dd className="mt-0.5">
                                        <a
                                            href={contactInfo.whatsappHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-bold text-[#B4F000] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                                        >
                                            {contactInfo.whatsappDisplay}
                                        </a>
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Mail className="w-4 h-4 text-[#B4F000] shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                    <dt className="font-bold text-white">
                                        Surel Resmi
                                    </dt>
                                    <dd className="mt-0.5">
                                        <a
                                            href={contactInfo.emailHref}
                                            className="font-semibold text-slate-200 hover:text-[#B4F000] hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                                        >
                                            {contactInfo.email}
                                        </a>
                                    </dd>
                                </div>
                            </div>
                        </dl>

                        <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <a
                                href={contactInfo.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[44px] px-4 rounded-xl bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                            >
                                Chat Admin via WhatsApp
                            </a>
                            <Link
                                to="/contact"
                                className="min-h-[44px] px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                            >
                                Halaman Kontak
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-3 text-center sm:text-left">
                    <p className="text-xs sm:text-sm text-slate-400 font-medium">
                        {contactInfo.copyrightText}
                    </p>

                    {!isMobile && (
                        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-300">
                            <Link
                                to="/#katalog-produk"
                                onClick={() =>
                                    handleFooterLinkClick("/#katalog-produk")
                                }
                                className="hover:text-[#B4F000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                            >
                                Katalog Produk
                            </Link>
                            <span aria-hidden="true" className="text-white/20">
                                •
                            </span>
                            <Link
                                to="/tracking"
                                className="hover:text-[#B4F000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                            >
                                Lacak Pesanan
                            </Link>
                            <span aria-hidden="true" className="text-white/20">
                                •
                            </span>
                            <Link
                                to="/faq"
                                className="hover:text-[#B4F000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                            >
                                Bantuan &amp; FAQ
                            </Link>
                            <span aria-hidden="true" className="text-white/20">
                                •
                            </span>
                            <Link
                                to="/contact"
                                className="hover:text-[#B4F000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded"
                            >
                                Hubungi Kami
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </footer>
    );
}
