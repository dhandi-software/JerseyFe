import { Menu, RotateCcw, Printer, Download } from "lucide-react";
import { cn } from "~/lib/utils";
import { TIME_VIEW_TABS } from "../constants";
import { OmsetPeriodDropdown } from "./OmsetPeriodDropdown";
import type { MonthOption, TimeView } from "../types";

interface OmsetPeriodFilterBarProps {
    timeView: TimeView;
    setTimeView: (view: TimeView) => void;
    selectedDate: string;
    setSelectedDate: (date: string) => void;
    selectedYear: number;
    setSelectedYear: (year: number) => void;
    selectedMonth: number;
    setSelectedMonth: (month: number) => void;
    years: number[];
    filteredMonths: MonthOption[];
    periodSelectorLabel: string;
    onOpenReportModal: () => void;
    onExportPdf: () => void;
    isExportingPdf: boolean;
    onOpenMobileMenu?: () => void;
    refreshing?: boolean;
    onRefresh?: () => void;
    lastUpdatedLabel?: string;
}

export function OmsetPeriodFilterBar({
    timeView,
    setTimeView,
    selectedDate,
    setSelectedDate,
    selectedYear,
    setSelectedYear,
    selectedMonth,
    setSelectedMonth,
    years,
    filteredMonths,
    periodSelectorLabel,
    onOpenReportModal,
    onExportPdf,
    isExportingPdf,
    onOpenMobileMenu,
    refreshing = false,
    onRefresh,
    lastUpdatedLabel,
}: OmsetPeriodFilterBarProps) {
    return (
        <header className="sticky top-0 z-30 backdrop-blur-md bg-white/95 border-b border-[#e3e9ee] w-full">
            <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-0 lg:min-h-[76px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                {/* Brand & Title */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        {onOpenMobileMenu && (
                            <button
                                type="button"
                                onClick={onOpenMobileMenu}
                                aria-label="Buka menu navigasi"
                                className="inline-flex lg:hidden items-center gap-1.5 h-10 px-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer"
                            >
                                <Menu className="w-5 h-5" />
                                <span className="text-xs font-semibold">Menu</span>
                            </button>
                        )}
                        <div
                            className="grid place-items-center rounded-xl shrink-0 size-10 shadow-xs"
                            style={{
                                backgroundImage:
                                    "linear-gradient(145deg, rgb(23, 63, 102) 6.17%, rgb(13, 118, 94) 93.83%)",
                            }}
                        >
                            <span className="font-['Manrope',sans-serif] font-extrabold text-xs text-white">
                                FA
                            </span>
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="font-['Manrope',sans-serif] font-bold text-sm text-[#14283e]">
                                FCSV Apparel
                            </span>
                            <span className="text-[11px] text-[#4a5b6c]">
                                Finance &amp; Operations
                            </span>
                        </div>
                    </div>

                    {/* Sync Status on Mobile */}
                    {onRefresh && (
                        <button
                            type="button"
                            onClick={onRefresh}
                            disabled={refreshing}
                            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                            title="Sinkronisasi data terkini"
                        >
                            <RotateCcw className={cn("w-4 h-4", refreshing && "animate-spin text-emerald-600")} />
                        </button>
                    )}
                </div>

                {/* Filters & Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                    {/* Time Frame Tabs */}
                    <div
                        role="tablist"
                        aria-label="Rentang waktu laporan"
                        className="inline-flex items-center bg-[#f4f7f8] border border-[#dbe3e8] rounded-xl p-1 gap-1"
                    >
                        {TIME_VIEW_TABS.map((tab) => {
                            const isActive = timeView === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setTimeView(tab.id)}
                                    className={cn(
                                        "h-9 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                                        isActive
                                            ? "bg-[#173f66] text-white shadow-xs"
                                            : "text-[#4a5b6c] hover:text-[#14283e] hover:bg-white/70"
                                    )}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Cascading Period Dropdown (Year -> Month -> Week -> Day) */}
                    <OmsetPeriodDropdown
                        timeView={timeView}
                        setTimeView={setTimeView}
                        selectedDate={selectedDate}
                        onSelectDate={setSelectedDate}
                        selectedYear={selectedYear}
                        onSelectYear={setSelectedYear}
                        selectedMonth={selectedMonth}
                        onSelectMonth={setSelectedMonth}
                        years={years}
                        filteredMonths={filteredMonths}
                        periodSelectorLabel={periodSelectorLabel}
                    />

                    {/* Real-time Refresh Sync Button */}
                    {onRefresh && (
                        <button
                            type="button"
                            onClick={onRefresh}
                            disabled={refreshing}
                            className="hidden lg:inline-flex items-center gap-1.5 h-11 px-3 bg-white border border-slate-300 hover:border-slate-400 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                            title={lastUpdatedLabel || "Perbarui data secara instan"}
                        >
                            <RotateCcw className={cn("w-3.5 h-3.5", refreshing && "animate-spin text-emerald-600")} />
                            <span>{refreshing ? "Memperbarui..." : "Sinkron"}</span>
                        </button>
                    )}

                    {/* Print / Full Report Modal Trigger */}
                    <button
                        type="button"
                        onClick={onOpenReportModal}
                        aria-label="Cetak rincian laporan keuangan"
                        className="h-11 px-3.5 bg-white border border-slate-300 hover:border-slate-400 rounded-xl text-xs font-bold text-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                        <Printer className="w-4 h-4 text-slate-600" />
                        <span>Cetak</span>
                    </button>

                    {/* Export PDF Button */}
                    <button
                        type="button"
                        onClick={onExportPdf}
                        disabled={isExportingPdf}
                        className={cn(
                            "h-11 px-4 rounded-xl text-xs font-bold text-white flex items-center gap-2 shadow-xs transition-colors cursor-pointer",
                            isExportingPdf
                                ? "bg-slate-400 cursor-not-allowed"
                                : "bg-[#173f66] hover:bg-[#12314f]"
                        )}
                    >
                        <Download className="w-4 h-4" />
                        <span>{isExportingPdf ? "Mengunduh..." : "Unduh PDF"}</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
