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
                    ? "w-full min-h-screen bg-[#0A0812] text-white px-4 py-6 font-sans"
                    : "w-full min-h-[calc(100vh-120px)] bg-[#0A0812] text-white py-8 sm:py-10 px-6 lg:px-10 font-sans"
            }
        >
            <div className="w-full space-y-8 sm:space-y-10">
                <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <div className="flex items-center gap-3">
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#B4F000]">
                                Profil &amp; Komitmen FCSV
                            </span>
                            <span
                                aria-hidden="true"
                                className="h-px w-12 bg-[#B4F000]/60"
                            />
                        </div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                            {data.headline}
                        </h1>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            {data.subtitle}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                            to="/category"
                            className="min-h-[48px] px-6 rounded-full bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm sm:text-base font-extrabold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            Lihat Katalog Bahan
                        </Link>
                        <Link
                            to="/customer/custom-jersey"
                            className="min-h-[48px] px-6 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-sm sm:text-base font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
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
                        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#120E1E] aspect-[16/10]">
                            <img
                                src="/images/jpg2.jpg"
                                alt="Produksi Jersey di Workshop FCSV Apparel Indonesia"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            <strong className="font-bold text-white">
                                Workshop Produksi:{" "}
                            </strong>
                            {data.workshopAddress} ({data.operationalHours})
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#120E1E] border border-white/10 p-6 sm:p-8 space-y-6">
                        <div className="space-y-3">
                            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                                {data.visionTitle}
                            </h2>
                            <blockquote className="text-xl sm:text-2xl font-black text-[#B4F000] leading-snug">
                                &ldquo;{data.visionStatement}&rdquo;
                            </blockquote>
                            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                                {data.visionSupportingText}
                            </p>
                        </div>

                        <div className="border-t border-white/10 pt-5 space-y-4">
                            <h3 className="text-base font-bold text-white">
                                {data.pillarsTitle}
                            </h3>
                            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                                {data.pillars.map((pillar) => (
                                    <div
                                        key={pillar.label}
                                        className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5"
                                    >
                                        <dt className="text-xs font-bold uppercase tracking-wider text-purple-300">
                                            {pillar.label}
                                        </dt>
                                        <dd className="text-sm sm:text-base font-extrabold text-white leading-snug">
                                            {pillar.value}
                                        </dd>
                                        <dd className="text-xs sm:text-sm text-slate-300 leading-relaxed">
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
                    className="bg-[#120E1E] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6"
                >
                    <div className="space-y-2 max-w-2xl">
                        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            {data.missionTitle}
                        </h2>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            {data.missionSubtitle}
                        </p>
                    </div>

                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {data.missions.map((mission) => (
                            <li
                                key={mission.number}
                                className="rounded-2xl bg-[#171226] border border-white/10 p-5 space-y-2.5"
                            >
                                <div className="flex items-baseline gap-2.5">
                                    <span className="text-lg sm:text-xl font-black text-[#B4F000] tabular-nums">
                                        {mission.number}.
                                    </span>
                                    <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                                        {mission.title}
                                    </h3>
                                </div>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    {mission.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section
                    aria-label="Konsultasi Pemesanan Tim"
                    className="rounded-3xl bg-gradient-to-r from-[#140E24] via-[#120E1E] to-[#1A1230] border border-white/10 p-6 sm:p-8 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                    <div className="space-y-1.5 max-w-2xl">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                            Konsultasikan Kebutuhan Seragam Tim Bersama Admin FCSV
                        </h2>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            Kami siap membantu pemilihan bahan dryfit, simulasi rincian ukuran pemain, hingga jadwal pengerjaan sesuai agenda tim Anda.
                        </p>
                    </div>

                    <div
                        className={
                            isMobile
                                ? "grid grid-cols-1 sm:grid-cols-2 gap-3 w-full"
                                : "flex flex-wrap items-center gap-3 shrink-0"
                        }
                    >
                        <a
                            href={data.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[48px] px-6 rounded-full bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm sm:text-base font-extrabold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            Chat WhatsApp ({data.whatsappDisplay})
                        </a>
                        <Link
                            to="/contact"
                            className="min-h-[48px] px-6 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-sm sm:text-base font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                        >
                            Halaman Kontak
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
