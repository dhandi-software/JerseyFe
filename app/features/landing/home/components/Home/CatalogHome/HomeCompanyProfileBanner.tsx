import { Link } from "react-router";
import type { HomeCompanyStorySectionProps } from "~/types";

export function HomeCompanyProfileBanner({
    companyProfile,
    variant = "desktop",
}: HomeCompanyStorySectionProps) {
    const isMobile = variant === "mobile";

    return (
        <section
            id="tentang-kami"
            aria-label="Tentang Perusahaan & Kontak FCSV Apparel Indonesia"
            className={
                isMobile
                    ? "w-full bg-white border border-slate-200 rounded-2xl p-5 space-y-5 scroll-mt-20"
                    : "w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:px-10 lg:py-9 scroll-mt-24"
            }
        >
            <div
                className={
                    isMobile
                        ? "border-b border-slate-200 pb-4 flex flex-col gap-3"
                        : "border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
                }
            >
                <div className="space-y-1">
                    <h2
                        className={
                            isMobile
                                ? "text-lg font-bold text-slate-950 tracking-tight"
                                : "text-xl sm:text-2xl font-bold text-slate-950 tracking-tight"
                        }
                    >
                        Tentang FCSV Apparel Indonesia
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                        Konveksi Produksi & Penjualan Seragam Olahraga Custom
                    </p>
                </div>

                <Link
                    to="/visi-misi"
                    className={
                        isMobile
                            ? "min-h-[44px] w-full px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                            : "min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center w-fit shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                    }
                >
                    Lihat Visi & Misi Perusahaan
                </Link>
            </div>

            <div
                className={
                    isMobile
                        ? "flex flex-col gap-6"
                        : "pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                }
            >
                <div className="lg:col-span-7 space-y-5 min-w-0">
                    <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <p>{companyProfile.summaryQuote}</p>
                        <p>
                            {companyProfile.servicesDescription}{" "}
                            {companyProfile.qualityCommitment}
                        </p>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Spesifikasi Layanan Produksi
                        </h3>
                        <dl className="divide-y divide-slate-200 border-y border-slate-200 text-xs sm:text-sm">
                            {companyProfile.serviceSpecs.map((spec) => (
                                <div
                                    key={spec.label}
                                    className={
                                        isMobile
                                            ? "py-2.5 flex flex-col gap-0.5"
                                            : "py-3 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-4"
                                    }
                                >
                                    <dt className="font-semibold text-slate-900">
                                        {spec.label}
                                    </dt>
                                    <dd className="text-slate-600 leading-relaxed">
                                        {spec.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div
                    className={
                        isMobile
                            ? "border-t border-slate-200 pt-5 space-y-4"
                            : "lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10 space-y-5"
                    }
                >
                    <div className="space-y-1">
                        <h3 className="text-base font-bold text-slate-950">
                            Informasi Kontak & Lokasi Workshop
                        </h3>
                        <p className="text-xs text-slate-600">
                            Hubungi layanan pelanggan kami untuk konsultasi bahan, rincian ukuran, dan pemesanan tim.
                        </p>
                    </div>

                    <dl className="divide-y divide-slate-200 border-y border-slate-200 text-xs sm:text-sm">
                        <div
                            className={
                                isMobile
                                    ? "py-2.5 flex flex-col gap-0.5"
                                    : "py-3 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-3"
                            }
                        >
                            <dt className="font-semibold text-slate-900">
                                Contact Person
                            </dt>
                            <dd className="text-slate-700">
                                <span className="font-medium">
                                    {companyProfile.contactPersonLabel}
                                </span>
                                <span className="mx-1.5 text-slate-300">|</span>
                                <a
                                    href={companyProfile.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-slate-900 underline underline-offset-2 hover:text-[#5B1D99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded"
                                >
                                    {companyProfile.whatsappDisplay}
                                </a>
                            </dd>
                        </div>

                        <div
                            className={
                                isMobile
                                    ? "py-2.5 flex flex-col gap-0.5"
                                    : "py-3 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-3"
                            }
                        >
                            <dt className="font-semibold text-slate-900">
                                Surel Resmi
                            </dt>
                            <dd>
                                <a
                                    href={companyProfile.emailHref}
                                    className="text-slate-700 hover:text-slate-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded"
                                >
                                    {companyProfile.email}
                                </a>
                            </dd>
                        </div>

                        <div
                            className={
                                isMobile
                                    ? "py-2.5 flex flex-col gap-0.5"
                                    : "py-3 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-3"
                            }
                        >
                            <dt className="font-semibold text-slate-900">
                                Jam Operasional
                            </dt>
                            <dd className="text-slate-700">
                                {companyProfile.operationalHours}
                            </dd>
                        </div>

                        <div
                            className={
                                isMobile
                                    ? "py-2.5 flex flex-col gap-0.5"
                                    : "py-3 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-3"
                            }
                        >
                            <dt className="font-semibold text-slate-900">
                                Alamat Workshop
                            </dt>
                            <dd className="text-slate-600 leading-relaxed">
                                {companyProfile.workshopAddress}
                            </dd>
                        </div>
                    </dl>

                    <div
                        className={
                            isMobile
                                ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1"
                                : "flex flex-wrap items-center gap-3 pt-1"
                        }
                    >
                        <a
                            href={companyProfile.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                        >
                            Hubungi via WhatsApp
                        </a>
                        <Link
                            to="/contact"
                            className="min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                        >
                            Formulir Kontak
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
