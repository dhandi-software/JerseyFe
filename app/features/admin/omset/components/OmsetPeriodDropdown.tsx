import { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Check, Calendar, ArrowLeft, Search, X, Layers } from "lucide-react";
import { cn } from "~/lib/utils";
import { MONTHS } from "../constants";
import type { MonthOption, TimeView, WeekOption } from "../types";

interface OmsetPeriodDropdownProps {
    timeView: TimeView;
    setTimeView?: (view: TimeView) => void;
    selectedDate: string;
    onSelectDate: (date: string) => void;
    selectedYear: number;
    onSelectYear: (year: number) => void;
    selectedMonth: number;
    onSelectMonth: (month: number) => void;
    years: number[];
    filteredMonths: MonthOption[];
    periodSelectorLabel: string;
    onPeriodApplied?: () => void;
    className?: string;
}

const DAY_NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export function OmsetPeriodDropdown({
    timeView,
    setTimeView,
    selectedDate,
    onSelectDate,
    selectedYear,
    onSelectYear,
    selectedMonth,
    onSelectMonth,
    years,
    periodSelectorLabel,
    onPeriodApplied,
    className,
}: OmsetPeriodDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Cascading state: user selects year first, then month, then day/week
    const [step, setStep] = useState<"year" | "month" | "week" | "day">("year");
    const [cascadingYear, setCascadingYear] = useState<number>(selectedYear);
    const [cascadingMonth, setCascadingMonth] = useState<number>(selectedMonth);
    const [searchDropdown, setSearchDropdown] = useState("");

    // Sync cascading state when dropdown opens
    useEffect(() => {
        if (isOpen) {
            setSearchDropdown("");
            setCascadingYear(selectedYear);
            setCascadingMonth(selectedMonth);
            setStep("year");
        }
    }, [isOpen, selectedYear, selectedMonth, timeView]);

    // Click outside listener
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            setIsOpen(false);
        }
    };

    // Generate week options for cascadingYear and cascadingMonth
    const weekOptions: WeekOption[] = useMemo(() => {
        const daysInMonth = new Date(cascadingYear, cascadingMonth, 0).getDate();
        const weeks: WeekOption[] = [];
        const ranges = [
            { start: 1, end: Math.min(7, daysInMonth) },
            { start: 8, end: Math.min(14, daysInMonth) },
            { start: 15, end: Math.min(21, daysInMonth) },
            { start: 22, end: Math.min(28, daysInMonth) },
        ];
        if (daysInMonth > 28) {
            ranges.push({ start: 29, end: daysInMonth });
        }

        const monthName = MONTHS.find((m) => m.value === cascadingMonth)?.label || "Bulan";

        ranges.forEach((r, idx) => {
            const startStr = String(r.start).padStart(2, "0");
            const endStr = String(r.end).padStart(2, "0");
            const mm = String(cascadingMonth).padStart(2, "0");
            const refDate = `${cascadingYear}-${mm}-${startStr}`;
            weeks.push({
                index: idx + 1,
                label: `Minggu ke-${idx + 1}`,
                dateRange: `${r.start} - ${r.end} ${monthName} ${cascadingYear}`,
                startDate: `${cascadingYear}-${mm}-${startStr}`,
                endDate: `${cascadingYear}-${mm}-${endStr}`,
                refDate,
            });
        });

        return weeks;
    }, [cascadingYear, cascadingMonth]);

    // Calendar grid calculations for daily selection
    const calendarDays = useMemo(() => {
        const firstDayOfWeek = new Date(cascadingYear, cascadingMonth - 1, 1).getDay();
        const daysInMonth = new Date(cascadingYear, cascadingMonth, 0).getDate();
        const days: Array<{ dayNum: number; dateStr: string } | null> = [];

        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push(null);
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const mm = String(cascadingMonth).padStart(2, "0");
            const dd = String(d).padStart(2, "0");
            days.push({
                dayNum: d,
                dateStr: `${cascadingYear}-${mm}-${dd}`,
            });
        }
        return days;
    }, [cascadingYear, cascadingMonth]);

    // Step navigation actions
    const handlePickYear = (year: number) => {
        setCascadingYear(year);
        setSearchDropdown("");
        if (timeView === "yearly") {
            onSelectYear(year);
            setIsOpen(false);
            onPeriodApplied?.();
        } else if (timeView === "all") {
            // If currently in all, picking a year switches to yearly
            setTimeView?.("yearly");
            onSelectYear(year);
            setIsOpen(false);
            onPeriodApplied?.();
        } else {
            setStep("month");
        }
    };

    const handlePickMonth = (month: number) => {
        setCascadingMonth(month);
        setSearchDropdown("");
        onSelectYear(cascadingYear);
        onSelectMonth(month);

        if (timeView === "monthly") {
            setIsOpen(false);
            onPeriodApplied?.();
        } else if (timeView === "weekly") {
            setStep("week");
        } else if (timeView === "daily") {
            setStep("day");
        } else {
            // If from yearly or all, switch to monthly view
            setTimeView?.("monthly");
            setIsOpen(false);
            onPeriodApplied?.();
        }
    };

    const handlePickWeek = (week: WeekOption) => {
        onSelectYear(cascadingYear);
        onSelectMonth(cascadingMonth);
        onSelectDate(week.refDate);
        if (timeView !== "weekly") {
            setTimeView?.("weekly");
        }
        setIsOpen(false);
        onPeriodApplied?.();
    };

    const handlePickDay = (dateStr: string) => {
        onSelectYear(cascadingYear);
        onSelectMonth(cascadingMonth);
        onSelectDate(dateStr);
        if (timeView !== "daily") {
            setTimeView?.("daily");
        }
        setIsOpen(false);
        onPeriodApplied?.();
    };

    const activeMonthObj = MONTHS.find((m) => m.value === cascadingMonth);

    // Filter items according to searchDropdown
    const q = searchDropdown.trim().toLowerCase();

    const displayedYears = useMemo(() => {
        if (!q) return years;
        return years.filter((y) => String(y).includes(q));
    }, [years, q]);

    const displayedMonths = useMemo(() => {
        if (!q) return MONTHS;
        return MONTHS.filter(
            (m) =>
                m.label.toLowerCase().includes(q) ||
                String(m.value) === q ||
                m.label.slice(0, 3).toLowerCase().includes(q)
        );
    }, [q]);

    const displayedWeeks = useMemo(() => {
        if (!q) return weekOptions;
        return weekOptions.filter(
            (w) =>
                w.label.toLowerCase().includes(q) ||
                w.dateRange.toLowerCase().includes(q)
        );
    }, [weekOptions, q]);

    return (
        <div ref={containerRef} className={cn("relative inline-block", className)}>
            {/* Trigger Button styled like BahanStatusSelect */}
            <button
                type="button"
                role="combobox"
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                aria-label={`Pilih periode: ${periodSelectorLabel}`}
                onClick={() => setIsOpen((prev) => !prev)}
                onKeyDown={handleKeyDown}
                className={cn(
                    "h-11 px-3.5 bg-white border rounded-xl text-left flex items-center justify-between gap-3 transition-colors cursor-pointer select-none",
                    isOpen
                        ? "border-slate-900 ring-2 ring-slate-900/10 shadow-sm"
                        : "border-slate-300 hover:border-slate-400"
                )}
            >
                <div className="flex items-center gap-2.5 min-w-0">
                    <Calendar className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-semibold text-slate-900 truncate">
                        {periodSelectorLabel}
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0 capitalize">
                        {timeView === "daily"
                            ? "Harian"
                            : timeView === "weekly"
                              ? "Mingguan"
                              : timeView === "monthly"
                                ? "Bulanan"
                                : timeView === "yearly"
                                  ? "Tahunan"
                                  : "Keseluruhan"}
                    </span>
                </div>

                <div className="pointer-events-none flex items-center justify-center text-slate-500">
                    <ChevronDown
                        className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            isOpen && "rotate-180 text-slate-900"
                        )}
                    />
                </div>
            </button>

            {/* Dropdown Popover */}
            {isOpen && (
                <div
                    role="dialog"
                    aria-label="Panel Pemilihan Periode"
                    className="absolute right-0 top-full mt-1.5 w-[330px] sm:w-[370px] bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden divide-y divide-slate-100 animate-in fade-in-50 zoom-in-95 duration-150"
                >
                    {/* Header with step backtrack */}
                    <div className="p-3 bg-slate-50/80 flex items-center justify-between">
                        <div className="flex items-center gap-2 min-w-0">
                            {step !== "year" && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchDropdown("");
                                        if (step === "day" || step === "week") setStep("month");
                                        else setStep("year");
                                    }}
                                    className="p-1 rounded-lg hover:bg-slate-200/60 text-slate-700 transition-colors cursor-pointer"
                                    title="Kembali"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                </button>
                            )}
                            <div>
                                <h3 className="text-xs font-bold font-['Manrope',sans-serif] text-slate-900">
                                    {step === "year" && "Langkah 1: Pilih Tahun"}
                                    {step === "month" && `Langkah 2: Pilih Bulan (${cascadingYear})`}
                                    {step === "week" && `Langkah 3: Pilih Minggu (${activeMonthObj?.label || ""} ${cascadingYear})`}
                                    {step === "day" && `Langkah 3: Pilih Tanggal (${activeMonthObj?.label || ""} ${cascadingYear})`}
                                </h3>
                                <p className="text-[11px] text-slate-500">
                                    {timeView === "yearly"
                                        ? "Pilih tahun laporan keuangan"
                                        : timeView === "monthly"
                                          ? "Pilih tahun lalu pilih bulan laporan"
                                          : timeView === "weekly"
                                            ? "Pilih minggu acuan"
                                            : timeView === "daily"
                                              ? "Pilih tanggal spesifik laporan"
                                              : "Pilih filter tahun atau keseluruhan"}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="text-xs font-medium text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                        >
                            Tutup
                        </button>
                    </div>

                    {/* Search Menu Input inside Dropdown */}
                    <div className="p-2.5 bg-white border-b border-slate-100">
                        <div className="relative flex items-center">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                            <input
                                type="text"
                                value={searchDropdown}
                                onChange={(e) => setSearchDropdown(e.target.value)}
                                placeholder={
                                    step === "year"
                                        ? "Cari tahun (misal: 2026)..."
                                        : step === "month"
                                          ? "Cari bulan (misal: November)..."
                                          : step === "week"
                                            ? "Cari minggu..."
                                            : "Cari tanggal..."
                                }
                                className="w-full h-8 pl-8 pr-7 text-xs bg-slate-50 border border-slate-200 focus:border-slate-400 focus:bg-white rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
                            />
                            {searchDropdown && (
                                <button
                                    type="button"
                                    onClick={() => setSearchDropdown("")}
                                    className="absolute right-2 text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Content Body with smooth scroll */}
                    <div className="p-3 max-h-[260px] overflow-y-auto space-y-1.5 scrollbar-thin">
                        {/* STEP 1: PILIH TAHUN */}
                        {step === "year" && (
                            <div className="space-y-1.5">
                                {/* Option for Keseluruhan (Semua Tahun) */}
                                {(!q || "keseluruhan semua tahun lifetime".includes(q)) && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTimeView?.("all");
                                            setIsOpen(false);
                                            onPeriodApplied?.();
                                        }}
                                        className={cn(
                                            "w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer border mb-2",
                                            timeView === "all"
                                                ? "bg-slate-900 text-white border-slate-900 font-bold shadow-xs"
                                                : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200 font-medium"
                                        )}
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span
                                                className={cn(
                                                    "w-2 h-2 rounded-full shrink-0",
                                                    timeView === "all" ? "bg-emerald-400" : "bg-emerald-600"
                                                )}
                                            />
                                            <div className="flex flex-col min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-sm font-bold">Keseluruhan</span>
                                                    <span
                                                        className={cn(
                                                            "text-[10px] px-1.5 py-0.2 rounded font-semibold",
                                                            timeView === "all"
                                                                ? "bg-emerald-500/20 text-emerald-300"
                                                                : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                        )}
                                                    >
                                                        Semua Tahun
                                                    </span>
                                                </div>
                                                <span
                                                    className={cn(
                                                        "text-[11px] truncate",
                                                        timeView === "all" ? "text-slate-300" : "text-slate-500"
                                                    )}
                                                >
                                                    Lihat ringkasan dari tahun ke tahun
                                                </span>
                                            </div>
                                        </div>
                                        {timeView === "all" && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                                    </button>
                                )}

                                {displayedYears.length === 0 && !("keseluruhan semua tahun".includes(q)) ? (
                                    <div className="py-6 text-center text-xs text-slate-400">
                                        Tahun tidak ditemukan
                                    </div>
                                ) : (
                                    displayedYears.map((y) => {
                                        const isSelected = cascadingYear === y && timeView !== "all";
                                        return (
                                            <button
                                                key={y}
                                                type="button"
                                                onClick={() => handlePickYear(y)}
                                                className={cn(
                                                    "w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer",
                                                    isSelected
                                                        ? "bg-slate-900 text-white font-bold shadow-xs"
                                                        : "hover:bg-slate-100 text-slate-800 font-medium"
                                                )}
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <span
                                                        className={cn(
                                                            "w-2 h-2 rounded-full",
                                                            isSelected ? "bg-emerald-400" : "bg-slate-300"
                                                        )}
                                                    />
                                                    <span className="text-sm">Tahun {y}</span>
                                                </div>
                                                {isSelected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        )}

                        {/* STEP 2: PILIH BULAN */}
                        {step === "month" && (
                            <div className="grid grid-cols-3 gap-2">
                                {displayedMonths.length === 0 ? (
                                    <div className="col-span-3 py-6 text-center text-xs text-slate-400">
                                        Bulan tidak ditemukan
                                    </div>
                                ) : (
                                    displayedMonths.map((m) => {
                                        const isSelected = cascadingMonth === m.value;
                                        return (
                                            <button
                                                key={m.value}
                                                type="button"
                                                onClick={() => handlePickMonth(m.value)}
                                                className={cn(
                                                    "p-2.5 rounded-xl text-center text-xs font-semibold border transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5",
                                                    isSelected
                                                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                                                        : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200"
                                                )}
                                            >
                                                <span>{m.label}</span>
                                                <span
                                                    className={cn(
                                                        "text-[10px] font-normal",
                                                        isSelected ? "text-slate-300" : "text-slate-500"
                                                    )}
                                                >
                                                    {cascadingYear}
                                                </span>
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        )}

                        {/* STEP 3A: PILIH MINGGU */}
                        {step === "week" && (
                            <div className="space-y-2">
                                {displayedWeeks.length === 0 ? (
                                    <div className="py-6 text-center text-xs text-slate-400">
                                        Minggu tidak ditemukan
                                    </div>
                                ) : (
                                    displayedWeeks.map((w) => {
                                        const isSelected = selectedDate === w.refDate;
                                        return (
                                            <button
                                                key={w.index}
                                                type="button"
                                                onClick={() => handlePickWeek(w)}
                                                className={cn(
                                                    "w-full p-2.5 rounded-xl text-left border flex items-center justify-between gap-3 transition-colors cursor-pointer",
                                                    isSelected
                                                        ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                                                        : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200"
                                                )}
                                            >
                                                <div>
                                                    <div className="text-xs font-bold">{w.label}</div>
                                                    <div
                                                        className={cn(
                                                            "text-[11px]",
                                                            isSelected ? "text-slate-300" : "text-slate-500"
                                                        )}
                                                    >
                                                        {w.dateRange}
                                                    </div>
                                                </div>
                                                {isSelected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        )}

                        {/* STEP 3B: PILIH HARI (KALENDER) */}
                        {step === "day" && (
                            <div>
                                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-1.5 uppercase">
                                    {DAY_NAMES.map((d) => (
                                        <div key={d} className="py-1">
                                            {d}
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-7 gap-1">
                                    {calendarDays.map((item, idx) => {
                                        if (!item) {
                                            return <div key={`empty-${idx}`} className="h-8" />;
                                        }
                                        const isSelected = selectedDate === item.dateStr;
                                        const matchesFilter = !q || String(item.dayNum) === q || item.dateStr.includes(q);
                                        return (
                                            <button
                                                key={item.dateStr}
                                                type="button"
                                                onClick={() => handlePickDay(item.dateStr)}
                                                className={cn(
                                                    "h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer",
                                                    isSelected
                                                        ? "bg-slate-900 text-white shadow-xs"
                                                        : matchesFilter
                                                          ? "hover:bg-slate-100 text-slate-700"
                                                          : "opacity-30 text-slate-300"
                                                )}
                                            >
                                                {item.dayNum}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer helper */}
                    <div className="p-2.5 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
                        <span>
                            {timeView === "all" ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                    <Layers className="w-3 h-3" /> Mode Keseluruhan
                                </span>
                            ) : (
                                <>
                                    Tahun: <strong>{cascadingYear}</strong>
                                    {step !== "year" && (
                                        <>
                                            {" · "}
                                            Bulan: <strong>{activeMonthObj?.label}</strong>
                                        </>
                                    )}
                                </>
                            )}
                        </span>
                        {step !== "year" && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchDropdown("");
                                    setStep("year");
                                }}
                                className="font-semibold text-slate-800 hover:underline cursor-pointer"
                            >
                                Ganti Tahun
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
