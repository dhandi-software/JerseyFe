import { Link } from "react-router";
import { useVisiMisi } from "~/hooks";

export function VisiMisiSection({
    variant = "desktop",
}: {
    variant?: "desktop" | "mobile";
}) {
    const isMobile = variant === "mobile";
    const data = useVisiMisi();

    return (
        <div
            className={
                isMobile
                    ? "w-full bg-[#F8F9FB] px-4 py-6 font-sans"
                    : "w-full bg-[#F8F9FB] py-8 sm:py-10 font-sans"
            }
        >
            <div className="container mx-auto px-0 sm:px-4 md:px-6 max-w-[1440px] space-y-8 sm:space-y-10">
                <header className="border-b border-slate-300 pb-6 sm:pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                    <div className="space-y-2.5 max-w-3xl">
                        <h1 className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-slate-950 tracking-tight leading-tight">
                            {data.headline}
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                            {data.subtitle}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <Link
                            to="/#katalog-produk"
                            className="min-h-[44px] px-4 rounded-xl bg-[#240B36] hover:bg-[#3B1258] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                        >
                            Lihat Katalog Bahan
                        </Link>
                        <Link
                            to="/customer/custom-jersey"
                            className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1D99]"
                        >
                            Pesan Custom Jersey
                        </Link>
                    </div>
                </header>

                <section
                    aria-label="Visi FCSV Apparel Indonesia"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[5fr_7fr] gap-6 lg:gap-10 items-start"
                >
                    <div className="space-y-3">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 aspect-[16/10]">
                            <img
                                src="/images/jpg2.jpg"
                                alt="Produksi Jersey di Workshop FCSV Apparel Indonesia"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            <strong className="font-bold text-slate-900">
                                Workshop Produksi:{" "}
                            </strong>
                            {data.workshopAddress} ({data.operationalHours})
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 tracking-tight">
                                {data.visionTitle}
                            </h2>
                            <blockquote className="text-[clamp(1.15rem,2vw,1.5rem)] font-bold text-[#240B36] leading-snug">
                                "{data.visionStatement}"
                            </blockquote>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                {data.visionSupportingText}
                            </p>
                        </div>

                        <div className="border-t border-slate-300 pt-5 space-y-3">
                            <h3 className="text-sm font-bold text-slate-900">
                                {data.pillarsTitle}
                            </h3>
                            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                                {data.pillars.map((pillar) => (
                                    <div
                                        key={pillar.label}
                                        className="border-t border-slate-200 sm:border-t-0 pt-3 sm:pt-0 space-y-1"
                                    >
                                        <dt className="text-xs font-bold text-[#5B1D99]">
                                            {pillar.label}
                                        </dt>
                                        <dd className="text-xs sm:text-sm font-bold text-slate-950 leading-snug">
                                            {pillar.value}
                                        </dd>
                                        <dd className="text-xs text-slate-600 leading-relaxed">
                                            {pillar.description}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </section>

                <section
                    aria-label="Misi FCSV Apparel Indonesia"
                    className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-8 lg:p-10 space-y-6"
                >
                    <div className="space-y-1.5 max-w-2xl">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                            {data.missionTitle}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {data.missionSubtitle}
                        </p>
                    </div>

                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                        {data.missions.map((mission) => (
                            <li
                                key={mission.number}
                                className="border-t border-slate-200 pt-4 space-y-2"
                            >
                                <div className="flex items-baseline gap-2.5">
                                    <span className="text-base sm:text-lg font-extrabold text-[#5B1D99] tabular-nums">
                                        {mission.number}.
                                    </span>
                                    <h3 className="text-sm sm:text-base font-extrabold text-slate-950 leading-snug">
                                        {mission.title}
                                    </h3>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {mission.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section
                    aria-label="Konsultasi Pemesanan Tim"
                    className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 lg:px-9 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                    <div className="space-y-1 max-w-2xl">
                        <h2 className="text-base sm:text-lg font-bold text-slate-950">
                            Konsultasikan Kebutuhan Seragam Tim Bersama Admin FCSV
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            Kami siap membantu pemilihan bahan dryfit, simulasi rincian ukuran pemain, hingga jadwal pengerjaan sesuai agenda tim Anda.
                        </p>
                    </div>

                    <div
                        className={
                            isMobile
                                ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full"
                                : "flex flex-wrap items-center gap-3 shrink-0"
                        }
                    >
                        <a
                            href={data.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                        >
                            Chat WhatsApp ({data.whatsappDisplay})
                        </a>
                        <Link
                            to="/contact"
                            className="min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                        >
                            Halaman Kontak
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
