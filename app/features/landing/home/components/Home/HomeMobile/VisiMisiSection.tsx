import { Link } from "react-router";
import { ArrowLeft, ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { useVisiMisi } from "~/hooks";

export function VisiMisiSection() {
    const data = useVisiMisi();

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
                            Profil &amp; Komitmen
                        </p>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
                            {data.headline}
                        </h1>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            {data.subtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <Link
                            to="/category"
                            className="min-h-[44px] px-3 rounded-xl bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                            Katalog Bahan
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                            to="/customer/custom-jersey"
                            className="min-h-[44px] px-3 rounded-xl bg-[#14141B] border border-white/10 active:bg-white/5 text-white text-xs font-bold inline-flex items-center justify-center transition-colors"
                        >
                            Custom Jersey
                        </Link>
                    </div>
                </header>

                <section
                    aria-label="Visi FCSV Apparel Indonesia"
                    className="rounded-2xl bg-[#14141B] border border-white/10 overflow-hidden"
                >
                    <div className="aspect-[16/10] w-full bg-[#0B0B0F]">
                        <img
                            src="/images/jpg2.jpg"
                            alt="Produksi Jersey di Workshop FCSV Apparel Indonesia"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="p-4 space-y-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B4F000] block">
                            {data.visionTitle}
                        </span>
                        <blockquote className="text-base font-bold text-white leading-snug">
                            &ldquo;{data.visionStatement}&rdquo;
                        </blockquote>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            {data.visionSupportingText}
                        </p>
                    </div>
                </section>

                <section
                    aria-label="Standar Kerja Workshop"
                    className="space-y-2.5"
                >
                    <h2 className="text-base font-extrabold text-white tracking-tight px-0.5">
                        {data.pillarsTitle}
                    </h2>

                    <dl className="rounded-2xl bg-[#14141B] border border-white/10 divide-y divide-white/10">
                        {data.pillars.map((pillar) => (
                            <div key={pillar.label} className="p-4 space-y-1">
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#B4F000]">
                                    {pillar.label}
                                </dt>
                                <dd className="text-sm font-bold text-white leading-snug">
                                    {pillar.value}
                                </dd>
                                <dd className="text-xs text-slate-400 leading-relaxed">
                                    {pillar.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section
                    aria-label="Misi FCSV Apparel Indonesia"
                    className="space-y-2.5"
                >
                    <div className="px-0.5 space-y-1">
                        <h2 className="text-base font-extrabold text-white tracking-tight">
                            {data.missionTitle}
                        </h2>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            {data.missionSubtitle}
                        </p>
                    </div>

                    <ol className="rounded-2xl bg-[#14141B] border border-white/10 divide-y divide-white/10">
                        {data.missions.map((mission) => (
                            <li
                                key={mission.number}
                                className="p-4 flex items-start gap-3"
                            >
                                <span className="w-8 h-8 rounded-lg bg-[#0B0B0F] border border-white/10 text-xs font-extrabold text-[#B4F000] tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                                    {mission.number}
                                </span>
                                <div className="min-w-0 space-y-1">
                                    <h3 className="text-sm font-bold text-white leading-snug">
                                        {mission.title}
                                    </h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        {mission.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <section
                    aria-label="Workshop dan Konsultasi"
                    className="rounded-2xl bg-[#14141B] border border-white/10 p-4 space-y-3.5"
                >
                    <div className="space-y-1">
                        <h2 className="text-base font-bold text-white">
                            Konsultasi Seragam Tim
                        </h2>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Butuh bantuan pemilihan bahan dryfit, rincian ukuran pemain, atau jadwal pengerjaan tim?
                        </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
                        <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">
                                {data.workshopAddress}
                            </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>{data.operationalHours}</span>
                        </div>
                    </div>

                    <div className="space-y-2 pt-1">
                        <a
                            href={data.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full min-h-[48px] px-4 rounded-xl bg-[#B4F000] active:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            Chat WhatsApp ({data.whatsappDisplay})
                        </a>
                        <Link
                            to="/contact"
                            className="w-full min-h-[44px] px-4 rounded-xl bg-[#0B0B0F] border border-white/10 active:bg-white/5 text-white text-xs font-bold inline-flex items-center justify-center transition-colors"
                        >
                            Halaman Kontak Lengkap
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
