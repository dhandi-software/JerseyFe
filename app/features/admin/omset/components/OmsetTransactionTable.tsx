import { useMemo } from "react";
import { Search, Loader2, X } from "lucide-react";
import type { FinanceTransactionRow } from "~/types";
import { cn } from "~/lib/utils";

interface OmsetTransactionTableProps {
    transactions: FinanceTransactionRow[];
    visibleTransactions: FinanceTransactionRow[];
    showAll: boolean;
    onToggleShowAll: () => void;
    txTypeFilter: "ALL" | "PEMASUKAN" | "PENGELUARAN";
    onFilterChange: (filter: "ALL" | "PEMASUKAN" | "PENGELUARAN") => void;
    periodLabel: string;
    onViewReceipt: (tx: FinanceTransactionRow) => void;
    searchInput?: string;
    onSearchChange?: (val: string) => void;
    isSearching?: boolean;
}

const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function formatTxDate(dateStr: string): string {
    if (!dateStr) return "-";
    try {
        const d = new Date(dateStr);
        if (Number.isNaN(d.getTime())) {
            const parts = dateStr.split("T")[0].split("-");
            if (parts.length === 3) {
                const day = parts[2].padStart(2, "0");
                const mIdx = Number(parts[1]) - 1;
                return `${day} ${SHORT_MONTHS[mIdx] || parts[1]}`;
            }
            return dateStr;
        }
        const day = String(d.getDate()).padStart(2, "0");
        const mIdx = d.getMonth();
        return `${day} ${SHORT_MONTHS[mIdx] || ""}`;
    } catch {
        return dateStr;
    }
}

export function OmsetTransactionTable({
    transactions,
    visibleTransactions,
    showAll,
    onToggleShowAll,
    txTypeFilter,
    onFilterChange,
    periodLabel,
    onViewReceipt,
    searchInput = "",
    onSearchChange,
    isSearching = false,
}: OmsetTransactionTableProps) {
    const totalCount = transactions.length;

    const filterTabs: Array<{ id: "ALL" | "PEMASUKAN" | "PENGELUARAN"; label: string }> = useMemo(
        () => [
            { id: "ALL", label: "Semua" },
            { id: "PEMASUKAN", label: "Pemasukan" },
            { id: "PENGELUARAN", label: "Pengeluaran" },
        ],
        []
    );

    return (
        <section
            aria-labelledby="transaksi-terbaru-heading"
            className="w-full bg-white rounded-[14px] border border-[#e8edf2] shadow-sm p-5 md:p-6 flex flex-col gap-4 font-['DM_Sans',sans-serif]"
        >
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3 border-b border-[#eef2f4]">
                <div>
                    <h2
                        id="transaksi-terbaru-heading"
                        className="text-[#14283e] text-[15px] font-bold font-['Manrope',sans-serif] tracking-[-0.225px] leading-tight"
                    >
                        Transaksi Terbaru
                    </h2>
                    <p className="text-[#6f8091] text-[11px] leading-relaxed mt-0.5">
                        Aktivitas kas masuk dan keluar {periodLabel}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    {/* Search Input with Debounced Backend API Hit */}
                    <div className="relative w-full sm:w-64 md:w-72">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => onSearchChange?.(e.target.value)}
                            placeholder="Cari transaksi (ID, nama, bahan)..."
                            className="w-full h-8 pl-8 pr-7 text-xs bg-[#f4f7f8] border border-[#dbe3e8] focus:border-slate-400 focus:bg-white rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
                        />
                        {isSearching ? (
                            <Loader2 className="w-3.5 h-3.5 text-slate-400 animate-spin absolute right-2.5 top-1/2 -translate-y-1/2" />
                        ) : searchInput ? (
                            <button
                                type="button"
                                onClick={() => onSearchChange?.("")}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        ) : null}
                    </div>

                    {/* Category Tabs */}
                    <div className="inline-flex items-center p-0.5 bg-[#f3f6f8] rounded-lg border border-[#e5ebf0]">
                        {filterTabs.map((tab) => {
                            const active = txTypeFilter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => onFilterChange(tab.id)}
                                    className={cn(
                                        "px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer",
                                        active
                                            ? "bg-white text-[#14283e] shadow-xs"
                                            : "text-[#6f8091] hover:text-[#14283e]"
                                    )}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* View All Toggle */}
                    {totalCount > 4 && (
                        <button
                            type="button"
                            onClick={onToggleShowAll}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-[#0d946d] hover:text-[#0b7a59] transition-colors cursor-pointer"
                        >
                            <span>{showAll ? "Tampilkan ringkas" : `Lihat semua (${totalCount})`}</span>
                            <img
                                alt=""
                                src="/assets/omset/6cee4b912a1788a05b19e87c37209b4b8b4cdac4.svg"
                                className={cn("size-3.5 transition-transform", showAll && "rotate-90")}
                            />
                        </button>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto -mx-2 md:mx-0">
                <table className="w-full min-w-[580px] border-collapse text-left">
                    <thead>
                        <tr className="bg-[#fbfcfc] h-[38px] border-b border-[#eef2f4]">
                            <th className="px-4 py-2 text-[9px] font-bold text-[#7b8b99] uppercase tracking-[0.63px] w-[110px]">
                                Tanggal
                            </th>
                            <th className="px-4 py-2 text-[9px] font-bold text-[#7b8b99] uppercase tracking-[0.63px]">
                                Deskripsi
                            </th>
                            <th className="px-4 py-2 text-[9px] font-bold text-[#7b8b99] uppercase tracking-[0.63px] w-[130px]">
                                Kategori
                            </th>
                            <th className="px-4 py-2 text-[9px] font-bold text-[#7b8b99] uppercase tracking-[0.63px] text-right w-[150px]">
                                Nominal
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eef2f4]">
                        {visibleTransactions.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-xs text-[#6f8091]">
                                    Belum ada catatan transaksi pada filter atau periode ini.
                                </td>
                            </tr>
                        ) : (
                            visibleTransactions.map((tx) => {
                                const isIncome = tx.type === "PEMASUKAN";
                                const isBahan = tx.category === "BAHAN_BAKU" || tx.category === "Pembelian Bahan";
                                const nominalColor = isIncome ? "text-[#0d946d]" : "text-[#b35d3c]";
                                const nominalSign = isIncome ? "+" : "−";

                                return (
                                    <tr key={tx.id} className="h-[54px] hover:bg-[#fafbfb] transition-colors">
                                        <td className="px-4 py-3 text-[11px] text-[#6f8091] font-normal whitespace-nowrap">
                                            {formatTxDate(tx.dateWib || tx.transactionDate)}
                                        </td>
                                        <td className="px-4 py-3 text-[11px] text-[#14283e] font-semibold">
                                            <div className="flex items-center gap-2">
                                                <span className="truncate max-w-[280px] md:max-w-[420px]">
                                                    {tx.title || tx.description || "Transaksi"}
                                                </span>
                                                {tx.buktiNotaUrl && (
                                                    <button
                                                        type="button"
                                                        onClick={() => onViewReceipt(tx)}
                                                        className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-medium bg-[#f0f4f8] hover:bg-[#e2eaf0] text-[#334e68] rounded border border-[#d3dfea] transition-colors cursor-pointer shrink-0"
                                                        title="Lihat bukti nota pengeluaran"
                                                    >
                                                        <span>Nota</span>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <span
                                                className={cn(
                                                    "inline-block px-2 py-0.5 rounded-[5px] text-[9px] font-semibold uppercase tracking-wide",
                                                    isIncome
                                                        ? "bg-[#eff8f4] text-[#0d946d]"
                                                        : isBahan
                                                            ? "bg-[#fef4ee] text-[#b35d3c]"
                                                            : "bg-[#eff3f6] text-[#536a7d]"
                                                )}
                                            >
                                                {tx.category || (isIncome ? "Penjualan" : "Operasional")}
                                            </span>
                                        </td>
                                        <td
                                            className={cn(
                                                "px-4 py-3 text-[11px] font-semibold text-right whitespace-nowrap",
                                                nominalColor
                                            )}
                                        >
                                            {nominalSign} Rp {Math.round(tx.amount).toLocaleString("id-ID")}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
