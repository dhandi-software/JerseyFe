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
            className="w-full bg-white border-t border-slate-200/80 font-sans"
        >
            <div className="container mx-auto px-4 md:px-6 max-w-[1440px] py-10 sm:py-12 space-y-10">
                <div
                    className={
                        isMobile
                            ? "flex flex-col gap-8"
                            : "grid grid-cols-1 lg:grid-cols-[4.5fr_4fr_3.5fr] gap-8 lg:gap-10 items-start"
                    }
                >
                    <div className="space-y-4 min-w-0">
                        <Link
                            to="/"
                            onClick={() => handleFooterLinkClick("/")}
                            className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                        >
                            <div className="w-11 h-11 rounded-xl bg-[#240B36] p-2 flex items-center justify-center shrink-0">
                                <img
                                    src="/images/FCSV.png"
                                    alt="Logo FCSV Apparel Indonesia"
                                    className="h-7 w-auto object-contain"
                                />
                            </div>
                            <div>
                                <p className="text-base font-extrabold text-slate-950 tracking-tight leading-tight">
                                    {contactInfo.companyName}
                                </p>
                                <p className="text-xs font-semibold text-[#5B1D99]">
                                    {contactInfo.tagline}
                                </p>
                            </div>
                        </Link>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[540px]">
                            {contactInfo.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {serviceTags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2.5 py-1 rounded-lg bg-[#F8F9FB] border border-slate-200/80 text-[11px] font-semibold text-slate-700"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="pt-1 space-y-2">
                            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-700">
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
                                        className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-[#F8F9FB] border border-slate-200/80 hover:border-[#5B1D99]/40 hover:bg-purple-50 text-slate-700 hover:text-[#5B1D99] inline-flex items-center justify-center gap-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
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
                            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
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
                                            className="min-h-[36px] py-1.5 inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 hover:text-[#5B1D99] transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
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
                            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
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
                                            className="min-h-[36px] py-1.5 inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 hover:text-[#5B1D99] transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FB] p-5 space-y-4 min-w-0">
                        <div className="space-y-1">
                            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#5B1D99]">
                                Hubungi Admin & Workshop
                            </h2>
                            <p className="text-sm font-bold text-slate-900">
                                Konsultasi Bahan, Desain & Pemesanan Tim
                            </p>
                        </div>

                        <dl className="space-y-2.5 text-xs text-slate-700">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-[#5B1D99] shrink-0 mt-0.5" />
                                <div>
                                    <dt className="font-bold text-slate-900">
                                        Lokasi Workshop
                                    </dt>
                                    <dd className="text-slate-600 leading-relaxed mt-0.5">
                                        {contactInfo.workshopAddress}
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Clock className="w-4 h-4 text-[#5B1D99] shrink-0 mt-0.5" />
                                <div>
                                    <dt className="font-bold text-slate-900">
                                        Jam Operasional
                                    </dt>
                                    <dd className="text-slate-600 mt-0.5">
                                        {contactInfo.operationalHours}
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Phone className="w-4 h-4 text-[#5B1D99] shrink-0 mt-0.5" />
                                <div>
                                    <dt className="font-bold text-slate-900">
                                        WhatsApp Admin
                                    </dt>
                                    <dd className="mt-0.5">
                                        <a
                                            href={contactInfo.whatsappHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-bold text-[#5B1D99] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99] rounded"
                                        >
                                            {contactInfo.whatsappDisplay}
                                        </a>
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Mail className="w-4 h-4 text-[#5B1D99] shrink-0 mt-0.5" />
                                <div>
                                    <dt className="font-bold text-slate-900">
                                        Surel Resmi
                                    </dt>
                                    <dd className="mt-0.5">
                                        <a
                                            href={contactInfo.emailHref}
                                            className="font-semibold text-slate-700 hover:text-[#5B1D99] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99] rounded"
                                        >
                                            {contactInfo.email}
                                        </a>
                                    </dd>
                                </div>
                            </div>
                        </dl>

                        <div className="pt-1 flex flex-wrap gap-2.5">
                            <a
                                href={contactInfo.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[44px] px-4 rounded-xl bg-[#240B36] hover:bg-[#3B1258] text-white text-xs font-bold inline-flex items-center justify-center flex-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                            >
                                Chat Admin via WhatsApp
                            </a>
                            <Link
                                to="/contact"
                                className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                            >
                                Halaman Kontak
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200/80 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-600 font-medium">
                        {contactInfo.copyrightText}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
                        <Link
                            to="/#katalog-produk"
                            onClick={() =>
                                handleFooterLinkClick("/#katalog-produk")
                            }
                            className="hover:text-[#5B1D99] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99] rounded"
                        >
                            Katalog Produk
                        </Link>
                        <span aria-hidden="true" className="text-slate-300">
                            •
                        </span>
                        <Link
                            to="/tracking"
                            className="hover:text-[#5B1D99] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99] rounded"
                        >
                            Lacak Pesanan
                        </Link>
                        <span aria-hidden="true" className="text-slate-300">
                            •
                        </span>
                        <Link
                            to="/faq"
                            className="hover:text-[#5B1D99] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99] rounded"
                        >
                            Bantuan & FAQ
                        </Link>
                        <span aria-hidden="true" className="text-slate-300">
                            •
                        </span>
                        <Link
                            to="/contact"
                            className="hover:text-[#5B1D99] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99] rounded"
                        >
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
