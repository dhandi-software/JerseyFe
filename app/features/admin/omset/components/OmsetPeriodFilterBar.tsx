import { RotateCcw, Printer, Download, CalendarRange, ChevronDown } from "lucide-react";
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
    refreshing = false,
    onRefresh,
    lastUpdatedLabel,
}: OmsetPeriodFilterBarProps) {
    return (
        <section className="bg-white border border-slate-200/80 rounded-2xl w-full p-4 lg:px-6 lg:py-5 shadow-2xs">
            <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <h2 className="text-sm lg:text-base font-bold text-slate-900 truncate">
                            Filter Laporan Keuangan
                        </h2>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                            Menampilkan: <span className="font-semibold text-slate-800">{periodSelectorLabel}</span>
                        </p>
                    </div>

                    {onRefresh && (
                        <button
                            type="button"
                            onClick={onRefresh}
                            disabled={refreshing}
                            aria-label="Perbarui data omset"
                            title={lastUpdatedLabel || "Perbarui data"}
                            className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-slate-50 text-slate-700 flex items-center justify-center active:bg-slate-100 cursor-pointer shrink-0"
                        >
                            <RotateCcw className={cn("w-4 h-4", refreshing && "animate-spin text-[#D25026]")} />
                        </button>
                    )}
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end gap-3 w-full">
                    <div className="w-full lg:w-[175px] shrink-0">
                        <label htmlFor="omset-period-type" className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Periode Laporan
                        </label>
                        <div className="relative">
                            <CalendarRange
                                aria-hidden="true"
                                className="w-4 h-4 text-[#D25026] pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                            />
                            <select
                                id="omset-period-type"
                                value={timeView}
                                onChange={(e) => setTimeView(e.target.value as TimeView)}
                                className="w-full min-h-[44px] appearance-none pl-9 pr-9 bg-white text-slate-900 border border-slate-300 hover:border-slate-400 rounded-xl text-sm font-bold shadow-2xs cursor-pointer [color-scheme:light] focus:outline-none focus:ring-2 focus:ring-[#D25026]/25 focus:border-[#D25026]"
                            >
                                {TIME_VIEW_TABS.map((tab) => (
                                    <option key={tab.id} value={tab.id} className="bg-white text-slate-900">
                                        {tab.label}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown
                                aria-hidden="true"
                                className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                            />
                        </div>
                    </div>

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

                    <div className="grid grid-cols-2 lg:flex items-center gap-2 pt-1 lg:pt-0 lg:ml-auto">
                        {onRefresh && (
                            <button
                                type="button"
                                onClick={onRefresh}
                                disabled={refreshing}
                                className="hidden lg:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 bg-slate-50 border border-slate-200 hover:bg-white hover:border-slate-300 rounded-xl text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                                title={lastUpdatedLabel || "Perbarui data"}
                            >
                                <RotateCcw className={cn("w-3.5 h-3.5", refreshing && "animate-spin text-[#D25026]")} />
                                <span>{refreshing ? "Memuat..." : "Sinkron"}</span>
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={onOpenReportModal}
                            aria-label="Cetak rincian laporan keuangan"
                            className="min-h-[44px] px-3.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <Printer className="w-4 h-4 text-slate-600" />
                            <span>Cetak</span>
                        </button>

                        <button
                            type="button"
                            onClick={onExportPdf}
                            disabled={isExportingPdf}
                            className={cn(
                                "min-h-[44px] px-4 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors cursor-pointer",
                                isExportingPdf
                                    ? "bg-slate-400 cursor-not-allowed"
                                    : "bg-[#D25026] hover:bg-[#B34320]"
                            )}
                        >
                            <Download className="w-4 h-4" />
                            <span>{isExportingPdf ? "Mengunduh..." : "Unduh PDF"}</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
