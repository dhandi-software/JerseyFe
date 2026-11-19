import { cn } from "~/lib/utils";
import type { BahanPerformanceRow, FinanceSummaryData } from "../types";

const ICON_CHEVRON_RIGHT = "/assets/omset/6cee4b912a1788a05b19e87c37209b4b8b4cdac4.svg";

interface OmsetHistoryCardProps {
    loading: boolean;
    isMounted: boolean;
    bahanPerformance: BahanPerformanceRow[];
    visibleBahan: BahanPerformanceRow[];
    showAllBahan: boolean;
    setShowAllBahan: (val: boolean) => void;
    summary: FinanceSummaryData;
}

function formatRupiah(amount: number): string {
    const rounded = Math.round(Number(amount) || 0);
    const absFormatted = Math.abs(rounded).toLocaleString("id-ID");
    return rounded < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

export function OmsetHistoryCard({
    loading,
    isMounted,
    bahanPerformance,
    visibleBahan,
    showAllBahan,
    setShowAllBahan,
    summary,
}: OmsetHistoryCardProps) {
    const pendapatanUsaha = summary.totalPemasukan;
    const hppBahanBaku = summary.bahanPengeluaran;
    const labaKotor = pendapatanUsaha - hppBahanBaku;
    const biayaOperasional = summary.manualPengeluaran;
    const labaBersih = summary.netProfit;
    const marginPct =
        pendapatanUsaha > 0 ? ((labaBersih / pendapatanUsaha) * 100).toFixed(1) : "0.0";

    return (
        <section
            aria-label="Ketersediaan bahan baku dan ringkasan laba rugi"
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full"
        >
            {/* Left 8 cols: Bahan Baku & Status Ketersediaan */}
            <article className="lg:col-span-8 bg-white border border-[#e3e9ee] rounded-2xl shadow-xs flex flex-col overflow-hidden">
                <div className="border-b border-[#edf1f3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4">
                    <div>
                        <h2 className="font-['Manrope',sans-serif] font-bold text-base text-[#14283e]">
                            Katalog &amp; Ketersediaan Bahan Baku
                        </h2>
                        <p className="font-['DM_Sans',sans-serif] text-xs text-[#4a5b6c] mt-0.5">
                            Status ketersediaan kain dan alokasi modal dari manajemen Bahan Baju
                        </p>
                    </div>
                    {bahanPerformance.length > 4 && (
                        <button
                            type="button"
                            onClick={() => setShowAllBahan(!showAllBahan)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#0b7a59] hover:bg-[#eaf7f3] transition-colors cursor-pointer"
                        >
                            <span>
                                {showAllBahan
                                    ? "Ringkas tampilan"
                                    : `Lihat semua (${bahanPerformance.length})`}
                            </span>
                            <img
                                src={ICON_CHEVRON_RIGHT}
                                alt=""
                                width={14}
                                height={14}
                                className={cn(
                                    "block shrink-0 transition-transform",
                                    showAllBahan && "rotate-90"
                                )}
                            />
                        </button>
                    )}
                </div>

                <div className="w-full overflow-x-auto">
                    {loading || !isMounted ? (
                        <div className="p-8 text-center text-xs text-slate-500">
                            Memuat data ketersediaan bahan baku...
                        </div>
                    ) : visibleBahan.length === 0 ? (
                        <div className="p-8 text-center space-y-1">
                            <p className="text-sm font-bold text-[#14283e]">
                                Belum ada bahan baku terdaftar
                            </p>
                            <p className="text-xs text-slate-500">
                                Tambahkan kain di menu Bahan Baju untuk memantau status ketersediaan dan modal di sini.
                            </p>
                        </div>
                    ) : (
                        <table className="w-full border-collapse min-w-[580px] text-left">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-100 h-10">
                                    <th className="px-5 py-2.5 text-[10px] font-bold tracking-wider uppercase text-slate-500">
                                        Bahan Kain
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-bold tracking-wider uppercase text-slate-500">
                                        Harga Beli (Modal)
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-bold tracking-wider uppercase text-slate-500">
                                        Harga Katalog
                                    </th>
                                    <th className="px-4 py-2.5 text-[10px] font-bold tracking-wider uppercase text-slate-500">
                                        Ketersediaan
                                    </th>
                                    <th className="px-5 py-2.5 text-right text-[10px] font-bold tracking-wider uppercase text-slate-500">
                                        Total Modal
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {visibleBahan.map((item) => {
                                    const rawStatus = (item.status || "Tersedia").trim().toLowerCase();
                                    const isHabis = rawStatus === "habis";
                                    const isMenipis = rawStatus === "menipis" || rawStatus === "tipis";

                                    const badgeConfig = isHabis
                                        ? {
                                              label: "Habis",
                                              sublabel: "Kosong",
                                              dotColor: "bg-rose-500",
                                              badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
                                          }
                                        : isMenipis
                                          ? {
                                                label: "Menipis",
                                                sublabel: "Stok Terbatas",
                                                dotColor: "bg-amber-500",
                                                badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
                                            }
                                          : {
                                                label: "Tersedia",
                                                sublabel: "Siap Dipesan",
                                                dotColor: "bg-emerald-500",
                                                badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
                                            };

                                    return (
                                        <tr
                                            key={item.id}
                                            className="h-[60px] hover:bg-slate-50/60 transition-colors"
                                        >
                                            <td className="px-5 py-3">
                                                <div className="flex items-center gap-3">
                                                    {item.imageUrl ? (
                                                        <img
                                                            src={item.imageUrl}
                                                            alt={item.nama}
                                                            className="size-9 rounded-lg object-cover border border-slate-200 shrink-0"
                                                        />
                                                    ) : (
                                                        <div className="size-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs shrink-0">
                                                            {item.nama.slice(0, 2).toUpperCase()}
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-900 leading-tight">
                                                            {item.nama}
                                                        </p>
                                                        <p className="text-[10px] text-slate-500 mt-0.5">
                                                            {item.kode}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                <span className="text-xs font-medium text-slate-700">
                                                    Rp {Number(item.hargaBeli || 0).toLocaleString("id-ID")}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                <span className="text-xs font-medium text-slate-700">
                                                    Rp {Number(item.hargaJual || 0).toLocaleString("id-ID")}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold select-none">
                                                    <span
                                                        className={cn("size-2 rounded-full", badgeConfig.dotColor)}
                                                        aria-hidden="true"
                                                    />
                                                    <span className={badgeConfig.badgeClass.split(" ")[1]}>
                                                        {badgeConfig.label}
                                                    </span>
                                                    <span className="text-slate-400 font-normal text-[10px]">
                                                        ({badgeConfig.sublabel})
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3 text-right whitespace-nowrap">
                                                <span className="text-xs font-bold text-slate-900">
                                                    Rp {Math.round(item.totalModal || item.hargaBeli || 0).toLocaleString("id-ID")}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </article>

            {/* Right 4 cols: Ringkasan Laba Rugi */}
            <article className="lg:col-span-4 bg-white border border-[#e3e9ee] rounded-2xl shadow-xs flex flex-col justify-between overflow-hidden">
                <div className="border-b border-[#edf1f3] px-6 py-4">
                    <h2 className="font-['Manrope',sans-serif] font-bold text-base text-[#14283e]">
                        Ringkasan Laba Rugi
                    </h2>
                    <p className="font-['DM_Sans',sans-serif] text-xs text-[#4a5b6c] mt-0.5">
                        Rekapitulasi laba kotor dan laba bersih periode terpilih
                    </p>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-3 text-xs">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center text-slate-600">
                            <span>Pendapatan Usaha</span>
                            <span className="font-semibold text-slate-900">
                                {formatRupiah(pendapatanUsaha)}
                            </span>
                        </div>
                        <div className="flex justify-between items-center text-slate-600">
                            <span>Modal Bahan Baku (HPP)</span>
                            <span className="font-semibold text-[#b35d3c]">
                                ({formatRupiah(hppBahanBaku)})
                            </span>
                        </div>
                        <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-slate-800 font-bold">
                            <span>Margin Kotor</span>
                            <span>{formatRupiah(labaKotor)}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-600">
                            <span>Biaya Operasional</span>
                            <span className="font-semibold text-[#b35d3c]">
                                ({formatRupiah(biayaOperasional)})
                            </span>
                        </div>
                    </div>

                    <div className="pt-4 border-t-2 border-slate-100 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-500">
                                Laba Bersih
                            </span>
                            <span
                                className={cn(
                                    "text-base font-extrabold font-['Manrope',sans-serif]",
                                    labaBersih >= 0 ? "text-[#0d946d]" : "text-[#b35d3c]"
                                )}
                            >
                                {formatRupiah(labaBersih)}
                            </span>
                        </div>
                        <div className="flex justify-between items-center text-[11px] text-slate-500">
                            <span>Margin Bersih:</span>
                            <span className="font-semibold text-slate-700">{marginPct}%</span>
                        </div>
                    </div>
                </div>
            </article>
        </section>
    );
}
