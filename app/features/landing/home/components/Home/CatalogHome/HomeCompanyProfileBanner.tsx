import { Link } from "react-router";
import { MapPin, Clock, Phone } from "lucide-react";
import type { HomeCompanyStorySectionProps } from "~/types";

export function HomeCompanyProfileBanner({
    companyProfile,
    variant = "desktop",
}: HomeCompanyStorySectionProps) {
    const isMobile = variant === "mobile";

    return (
        <section
            id="tentang-kami"
            aria-label="Tentang Kami - FCSV Apparel Indonesia"
            className="w-full bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 lg:px-10 lg:py-9 scroll-mt-24"
        >
            <div
                className={
                    isMobile
                        ? "flex flex-col gap-6"
                        : "grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-8 lg:gap-12 items-start"
                }
            >
                <div className="w-full space-y-5 min-w-0">
                    <div className="w-full space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B1D99]">
                            TENTANG KAMI
                        </p>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight leading-snug">
                            FCSV Apparel Indonesia: Konveksi Jersey Custom Tim & Komunitas
                        </h2>
                    </div>

                    <div className="w-full space-y-2.5">
                        <p className="w-full text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                            {companyProfile.summaryQuote}
                        </p>
                        <p className="w-full text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {companyProfile.servicesDescription}{" "}
                            {companyProfile.qualityCommitment}
                        </p>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {companyProfile.serviceSpecs.map((spec) => (
                            <div
                                key={spec.label}
                                className="rounded-xl border border-slate-200/80 bg-[#F8F9FB] p-3.5 space-y-1"
                            >
                                <dt className="text-xs font-bold text-slate-900">
                                    {spec.label}
                                </dt>
                                <dd className="text-xs text-slate-600 leading-relaxed">
                                    {spec.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div
                    className={
                        isMobile
                            ? "w-full border-t border-slate-200/80 pt-5 flex flex-col justify-between gap-4"
                            : "w-full border-t border-slate-200/80 pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:border-slate-200/80 lg:pl-8 flex flex-col justify-between gap-5 h-full"
                    }
                >
                    <div className="w-full space-y-4">
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-[#5B1D99] shrink-0" />
                                <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
                                    LOKASI WORKSHOP & KONTAK
                                </span>
                            </div>
                            <p className="w-full text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {companyProfile.workshopAddress}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-slate-200/80 bg-[#F8F9FB] p-3.5 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                                    <Clock className="w-3.5 h-3.5 text-[#5B1D99]" />
                                    <span>Jam Operasional</span>
                                </div>
                                <p className="text-xs text-slate-600">
                                    {companyProfile.operationalHours}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200/80 bg-[#F8F9FB] p-3.5 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                                    <Phone className="w-3.5 h-3.5 text-[#5B1D99]" />
                                    <span>WhatsApp Admin</span>
                                </div>
                                <a
                                    href={companyProfile.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold text-[#5B1D99] hover:underline block"
                                >
                                    {companyProfile.whatsappDisplay}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                            href={companyProfile.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-4 rounded-xl bg-[#240B36] hover:bg-[#3B1258] text-white text-xs font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                        >
                            Hubungi Admin via WhatsApp
                        </a>
                        <Link
                            to="/visi-misi"
                            className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                        >
                            Lihat Visi & Misi FCSV
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
