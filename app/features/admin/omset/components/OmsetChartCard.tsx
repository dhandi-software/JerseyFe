import { useState } from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import { cn } from "~/lib/utils";
import type {
    BahanPerformanceRow,
    ExpenseBreakdownItem,
    RevenueBreakdownItem,
    FinanceSummaryData,
    SalesDataItem,
    TimeView,
    PieChartMode,
} from "../types";

const REVENUE_COLORS = ["#0d946d", "#10b981", "#059669", "#34d399", "#14b8a6"];
const EXPENSE_COLORS = ["#173f66", "#b35d3c", "#e7a845", "#c2410c", "#64748b"];

interface OmsetChartCardProps {
    loading: boolean;
    error?: string | null;
    isMounted: boolean;
    activeData: SalesDataItem[];
    timeView: TimeView;
    summary: FinanceSummaryData;
    expenseBreakdown: ExpenseBreakdownItem[];
    revenueBreakdown: RevenueBreakdownItem[];
    bahanPerformance: BahanPerformanceRow[];
    onRetry?: () => void;
}

function formatCompactIdr(amount: number): string {
    const abs = Math.abs(Number(amount) || 0);
    if (abs >= 1_000_000_000) {
        return `Rp${(amount / 1_000_000_000).toFixed(1).replace(".", ",")} M`;
    }
    if (abs >= 1_000_000) {
        return `Rp${(amount / 1_000_000).toFixed(1).replace(".", ",")} jt`;
    }
    if (abs >= 1_000) {
        return `Rp${Math.round(amount / 1_000).toLocaleString("id-ID")} rb`;
    }
    return `Rp${Math.round(amount).toLocaleString("id-ID")}`;
}

export function OmsetChartCard({
    loading,
    error,
    isMounted,
    activeData,
    timeView,
    summary,
    expenseBreakdown,
    revenueBreakdown,
    bahanPerformance,
    onRetry,
}: OmsetChartCardProps) {
    const [chartMode, setChartMode] = useState<PieChartMode>("pemasukan");

    const chartTitle =
        timeView === "daily"
            ? "Arus Kas Harian"
            : timeView === "weekly"
                ? "Arus Kas Mingguan"
                : timeView === "yearly"
                    ? "Arus Kas Tahunan"
                    : timeView === "all"
                        ? "Arus Kas Keseluruhan (Tahun ke Tahun)"
                        : "Arus Kas Bulanan";

    const chartSubtitle =
        timeView === "all"
            ? "Perbandingan akumulasi pemasukan pesanan dan pengeluaran modal bahan baku dari tahun ke tahun"
            : "Perbandingan pemasukan pesanan dan pengeluaran modal bahan baku";

    const hasCashflowActivity = activeData.some(
        (d) => Number(d.pemasukan || d.pv || 0) > 0 || Number(d.pengeluaran || 0) > 0
    );

    // Compute pie slices based on chartMode
    const { slices, centerTitle, centerAmount, centerColor, emptyText, colors } = (() => {
        if (chartMode === "pemasukan") {
            const rawItems: Array<{ nama: string; total: number; percentage: number }> =
                revenueBreakdown.length > 0
                    ? revenueBreakdown
                    : summary.totalPemasukan > 0
                        ? [
                            {
                                nama: "Penjualan Jersey & Custom",
                                total: summary.orderPemasukan || summary.totalPemasukan,
                                percentage: 100,
                            },
                        ]
                        : [];

            const total = summary.totalPemasukan > 0
                ? summary.totalPemasukan
                : rawItems.reduce((acc, curr) => acc + curr.total, 0);

            return {
                slices: rawItems.slice(0, 5),
                centerTitle: "Total Masuk",
                centerAmount: formatCompactIdr(total),
                centerColor: "text-[#0d946d]",
                emptyText: "Belum ada pemasukan pada periode ini.",
                colors: REVENUE_COLORS,
            };
        }

        if (chartMode === "pengeluaran") {
            const rawItems: Array<{ nama: string; total: number; percentage: number }> =
                expenseBreakdown.length > 0
                    ? expenseBreakdown
                    : bahanPerformance.length > 0
                        ? bahanPerformance
                            .filter((b) => Number(b.totalModal) > 0)
                            .slice(0, 5)
                            .map((b) => ({
                                nama: b.nama,
                                total: Number(b.totalModal),
                                percentage: 0,
                            }))
                        : [];

            const total = summary.totalPengeluaran > 0
                ? summary.totalPengeluaran
                : rawItems.reduce((acc, curr) => acc + curr.total, 0);

            return {
                slices: rawItems.slice(0, 5),
                centerTitle: "Total Keluar",
                centerAmount: formatCompactIdr(total),
                centerColor: "text-[#b35d3c]",
                emptyText: "Belum ada pengeluaran pada periode ini.",
                colors: EXPENSE_COLORS,
            };
        }

        // Mode "arus_kas" (Pemasukan vs Pengeluaran ratio)
        const totalIn = summary.totalPemasukan;
        const totalOut = summary.totalPengeluaran;
        const net = summary.netProfit;
        const grandTotal = totalIn + totalOut;

        const cashflowSlices = grandTotal > 0
            ? [
                {
                    nama: "Pemasukan (Kas Masuk)",
                    total: totalIn,
                    percentage: Math.round((totalIn / grandTotal) * 100),
                },
                {
                    nama: "Pengeluaran (Kas Keluar)",
                    total: totalOut,
                    percentage: Math.round((totalOut / grandTotal) * 100),
                },
            ]
            : [];

        return {
            slices: cashflowSlices,
            centerTitle: "Laba Bersih",
            centerAmount: formatCompactIdr(net),
            centerColor: net >= 0 ? "text-[#0d946d]" : "text-[#b35d3c]",
            emptyText: "Belum ada aktivitas kas pada periode ini.",
            colors: ["#0d946d", "#b35d3c"],
        };
    })();

    // Donut SVG circumference and stroke offset math
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const totalSliceValue = slices.reduce((sum, i) => sum + i.total, 0);
    let cumulativeFraction = 0;

    return (
        <section
            aria-label="Grafik arus kas dan komposisi keuangan"
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full"
        >
            {/* Left 8 cols: Area Chart Arus Kas */}
            <article className="lg:col-span-8 bg-white border border-[#e3e9ee] rounded-2xl shadow-xs flex flex-col overflow-hidden">
                <div className="border-b border-[#edf1f3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4">
                    <div>
                        <h2 className="font-['Manrope',sans-serif] font-bold text-base text-[#14283e]">
                            {chartTitle}
                        </h2>
                        <p className="font-['DM_Sans',sans-serif] text-xs text-[#4a5b6c] mt-0.5">
                            {chartSubtitle}
                        </p>
                    </div>
                    <div className="flex items-center gap-5 shrink-0 text-xs font-medium">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#18a77b]" />
                            <span className="text-[#4a5b6c]">Pemasukan</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#e2a23b]" />
                            <span className="text-[#4a5b6c]">Pengeluaran</span>
                        </div>
                    </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-center min-h-[260px]">
                    {loading || !isMounted ? (
                        <div
                            role="status"
                            className="w-full h-[220px] rounded-xl bg-slate-50 border border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 p-4 text-center"
                        >
                            <div className="w-6 h-6 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                            <p className="text-xs font-semibold text-slate-500">
                                Memuat grafik arus kas periode terpilih...
                            </p>
                        </div>
                    ) : error ? (
                        <div
                            role="alert"
                            className="w-full h-[220px] rounded-xl bg-rose-50 border border-rose-200 flex flex-col items-center justify-center gap-2 p-4 text-center"
                        >
                            <p className="text-xs font-bold text-rose-800">
                                Gagal memuat grafik arus kas: {error}
                            </p>
                            {onRetry && (
                                <button
                                    type="button"
                                    onClick={onRetry}
                                    className="px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 transition-colors cursor-pointer"
                                >
                                    Coba Lagi
                                </button>
                            )}
                        </div>
                    ) : !hasCashflowActivity ? (
                        <div className="w-full h-[220px] rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col items-center justify-center p-4 text-center space-y-1">
                            <p className="text-sm font-bold text-[#14283e]">
                                Belum ada pergerakan kas pada periode ini
                            </p>
                            <p className="text-xs text-slate-500 max-w-sm">
                                Grafik akan memplot pemasukan dari pesanan masuk dan pengeluaran modal bahan baku saat ada transaksi.
                            </p>
                        </div>
                    ) : (
                        <div className="w-full h-[230px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    data={activeData}
                                    margin={{ top: 12, right: 12, left: -16, bottom: 0 }}
                                >
                                    <defs>
                                        <linearGradient id="gradPemasukan" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0d946d" stopOpacity={0.25} />
                                            <stop offset="95%" stopColor="#0d946d" stopOpacity={0.0} />
                                        </linearGradient>
                                        <linearGradient id="gradPengeluaran" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#e2a23b" stopOpacity={0.25} />
                                            <stop offset="95%" stopColor="#e2a23b" stopOpacity={0.0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f3" />
                                    <XAxis
                                        dataKey="label"
                                        tickLine={false}
                                        axisLine={{ stroke: "#e3e9ee" }}
                                        tick={{ fill: "#6f8091", fontSize: 11 }}
                                        dy={6}
                                    />
                                    <YAxis
                                        tickLine={false}
                                        axisLine={false}
                                        tick={{ fill: "#6f8091", fontSize: 10 }}
                                        tickFormatter={(val) => formatCompactIdr(Number(val) || 0)}
                                    />
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (!active || !payload || !payload.length) return null;
                                            const item = payload[0].payload as SalesDataItem;
                                            const masuk = item.pemasukan || item.pv || 0;
                                            const keluar = item.pengeluaran || 0;
                                            const laba = masuk - keluar;
                                            return (
                                                <div className="bg-slate-900 text-white rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[170px] border border-slate-700">
                                                    <p className="font-bold text-slate-200 border-b border-slate-800 pb-1">
                                                        {item.label || item.name}
                                                    </p>
                                                    <div className="flex justify-between items-center text-emerald-400">
                                                        <span>Pemasukan:</span>
                                                        <span className="font-semibold">
                                                            Rp {masuk.toLocaleString("id-ID")}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center text-amber-400">
                                                        <span>Pengeluaran:</span>
                                                        <span className="font-semibold">
                                                            Rp {keluar.toLocaleString("id-ID")}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center text-slate-300 pt-1 border-t border-slate-800">
                                                        <span>Laba Bersih:</span>
                                                        <span
                                                            className={cn(
                                                                "font-bold",
                                                                laba >= 0 ? "text-emerald-400" : "text-rose-400"
                                                            )}
                                                        >
                                                            {laba >= 0 ? "+" : "−"}Rp {Math.abs(laba).toLocaleString("id-ID")}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="pemasukan"
                                        stroke="#0d946d"
                                        strokeWidth={2.5}
                                        fill="url(#gradPemasukan)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="pengeluaran"
                                        stroke="#e2a23b"
                                        strokeWidth={2}
                                        strokeDasharray="4 4"
                                        fill="url(#gradPengeluaran)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>
            </article>

            {/* Right 4 cols: Pie / Donut Chart with Pemasukan & Pengeluaran Toggle */}
            <article className="lg:col-span-4 bg-white border border-[#e3e9ee] rounded-2xl shadow-xs flex flex-col overflow-hidden">
                {/* Header with Segment Toggle */}
                <div className="border-b border-[#edf1f3] px-5 py-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-['Manrope',sans-serif] font-bold text-sm text-[#14283e]">
                            Komposisi Finansial
                        </h2>
                        <span className="text-[11px] text-slate-500 font-medium">
                            {chartMode === "pemasukan"
                                ? "Kategori Masuk"
                                : chartMode === "pengeluaran"
                                    ? "Kategori Keluar"
                                    : "Rasio Kas"}
                        </span>
                    </div>

                    {/* Segment Switcher */}
                    <div
                        role="tablist"
                        aria-label="Pilih tampilan komposisi"
                        className="grid grid-cols-3 p-1 bg-slate-100 rounded-xl gap-1 text-center"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={chartMode === "pemasukan"}
                            onClick={() => setChartMode("pemasukan")}
                            className={cn(
                                "py-1.5 px-2 text-[11px] font-bold rounded-lg transition-all cursor-pointer",
                                chartMode === "pemasukan"
                                    ? "bg-white text-emerald-700 shadow-xs"
                                    : "text-slate-600 hover:text-slate-900"
                            )}
                        >
                            Pemasukan
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={chartMode === "pengeluaran"}
                            onClick={() => setChartMode("pengeluaran")}
                            className={cn(
                                "py-1.5 px-2 text-[11px] font-bold rounded-lg transition-all cursor-pointer",
                                chartMode === "pengeluaran"
                                    ? "bg-white text-amber-800 shadow-xs"
                                    : "text-slate-600 hover:text-slate-900"
                            )}
                        >
                            Pengeluaran
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={chartMode === "arus_kas"}
                            onClick={() => setChartMode("arus_kas")}
                            className={cn(
                                "py-1.5 px-2 text-[11px] font-bold rounded-lg transition-all cursor-pointer",
                                chartMode === "arus_kas"
                                    ? "bg-white text-slate-900 shadow-xs"
                                    : "text-slate-600 hover:text-slate-900"
                            )}
                        >
                            Arus Kas
                        </button>
                    </div>
                </div>

                {/* Donut Chart Visual & Legend */}
                <div className="p-5 flex-1 flex flex-col items-center justify-center">
                    {slices.length === 0 ? (
                        <div className="py-10 text-center space-y-1">
                            <p className="text-xs font-semibold text-slate-500">
                                {emptyText}
                            </p>
                        </div>
                    ) : (
                        <div className="w-full flex flex-col items-center gap-4">
                            {/* SVG Donut */}
                            <div className="relative size-[132px] shrink-0">
                                <svg
                                    viewBox="0 0 132 132"
                                    className="size-full -rotate-90 transform"
                                    aria-hidden="true"
                                >
                                    <circle
                                        cx="66"
                                        cy="66"
                                        r={radius}
                                        fill="transparent"
                                        stroke="#f1f5f9"
                                        strokeWidth="16"
                                    />
                                    {slices.map((item, idx) => {
                                        const fraction = totalSliceValue > 0 ? item.total / totalSliceValue : 0;
                                        const strokeDasharray = `${fraction * circumference} ${circumference}`;
                                        const strokeDashoffset = -cumulativeFraction * circumference;
                                        cumulativeFraction += fraction;
                                        const strokeColor = colors[idx % colors.length];

                                        return (
                                            <circle
                                                key={item.nama}
                                                cx="66"
                                                cy="66"
                                                r={radius}
                                                fill="transparent"
                                                stroke={strokeColor}
                                                strokeWidth="16"
                                                strokeDasharray={strokeDasharray}
                                                strokeDashoffset={strokeDashoffset}
                                                strokeLinecap="butt"
                                                className="transition-all duration-300"
                                            />
                                        );
                                    })}
                                </svg>
                                {/* Center Badge */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                                        {centerTitle}
                                    </span>
                                    <span className={cn("text-sm font-extrabold font-['Manrope',sans-serif]", centerColor)}>
                                        {centerAmount}
                                    </span>
                                </div>
                            </div>

                            {/* Legend Breakdown */}
                            <div className="w-full space-y-2 divide-y divide-slate-100 text-xs">
                                {slices.map((item, idx) => {
                                    const dotColor = colors[idx % colors.length];
                                    const pct =
                                        totalSliceValue > 0
                                            ? Math.round((item.total / totalSliceValue) * 100)
                                            : item.percentage || 0;

                                    return (
                                        <div
                                            key={item.nama}
                                            className="pt-2 flex items-center justify-between gap-2"
                                        >
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span
                                                    className="size-2.5 rounded-full shrink-0"
                                                    style={{ backgroundColor: dotColor }}
                                                />
                                                <span className="text-slate-800 font-medium truncate max-w-[130px] sm:max-w-[160px]">
                                                    {item.nama}
                                                </span>
                                            </div>
                                            <div className="text-right shrink-0 flex items-center gap-2">
                                                <span className="text-[11px] font-semibold text-slate-500">
                                                    {pct}%
                                                </span>
                                                <span className="font-bold text-slate-900 text-xs">
                                                    Rp {Math.round(item.total).toLocaleString("id-ID")}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </article>
        </section>
    );
}
