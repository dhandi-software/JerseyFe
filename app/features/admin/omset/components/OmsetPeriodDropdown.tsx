import { useMemo } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { cn } from "~/lib/utils";
import { MONTHS } from "../constants";
import type { MonthOption, TimeView } from "../types";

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
    periodSelectorLabel?: string;
    onPeriodApplied?: () => void;
    className?: string;
}

const fieldLabelClass = "block text-[11px] font-semibold text-slate-500 mb-1";

const selectBaseClass =
    "w-full min-h-[44px] appearance-none pl-3.5 pr-9 bg-white hover:border-slate-300 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 shadow-2xs transition-colors cursor-pointer [color-scheme:light] focus:outline-none focus:ring-2 focus:ring-[#D25026]/25 focus:border-[#D25026]";

function SelectField({
    id,
    label,
    value,
    onChange,
    children,
    className,
}: {
    id: string;
    label: string;
    value: string | number;
    onChange: (value: string) => void;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn("min-w-0", className)}>
            <label htmlFor={id} className={fieldLabelClass}>
                {label}
            </label>
            <div className="relative">
                <select
                    id={id}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={selectBaseClass}
                >
                    {children}
                </select>
                <ChevronDown
                    aria-hidden="true"
                    className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
            </div>
        </div>
    );
}

export function OmsetPeriodDropdown({
    timeView,
    selectedDate,
    onSelectDate,
    selectedYear,
    onSelectYear,
    selectedMonth,
    onSelectMonth,
    years,
    filteredMonths,
    onPeriodApplied,
    className,
}: OmsetPeriodDropdownProps) {
    const monthOptions = filteredMonths.length > 0 ? filteredMonths : MONTHS;

    const weekOptions = useMemo(() => {
        const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
        const ranges = [
            { start: 1, end: Math.min(7, daysInMonth) },
            { start: 8, end: Math.min(14, daysInMonth) },
            { start: 15, end: Math.min(21, daysInMonth) },
            { start: 22, end: Math.min(28, daysInMonth) },
        ];
        if (daysInMonth > 28) {
            ranges.push({ start: 29, end: daysInMonth });
        }

        const mm = String(selectedMonth).padStart(2, "0");
        return ranges.map((r, idx) => ({
            refDate: `${selectedYear}-${mm}-${String(r.start).padStart(2, "0")}`,
            label: `Minggu ${idx + 1} (${r.start}-${r.end})`,
            start: r.start,
            end: r.end,
        }));
    }, [selectedYear, selectedMonth]);

    const activeWeekRef = useMemo(() => {
        const match = weekOptions.find((w) => {
            if (!selectedDate) return false;
            const [y, m, d] = selectedDate.split("-").map(Number);
            return y === selectedYear && m === selectedMonth && d >= w.start && d <= w.end;
        });
        return match?.refDate || weekOptions[0]?.refDate || selectedDate;
    }, [weekOptions, selectedDate, selectedYear, selectedMonth]);

    const handleYearChange = (nextYear: number) => {
        onSelectYear(nextYear);
        if (timeView === "weekly") {
            const mm = String(selectedMonth).padStart(2, "0");
            onSelectDate(`${nextYear}-${mm}-01`);
        }
        onPeriodApplied?.();
    };

    const handleMonthChange = (nextMonth: number) => {
        onSelectMonth(nextMonth);
        if (timeView === "weekly") {
            const mm = String(nextMonth).padStart(2, "0");
            onSelectDate(`${selectedYear}-${mm}-01`);
        }
        onPeriodApplied?.();
    };

    if (timeView === "all") {
        return null;
    }

    if (timeView === "daily") {
        return (
            <div className={cn("w-full lg:w-auto", className)}>
                <label htmlFor="omset-date-picker" className={fieldLabelClass}>
                    Tanggal
                </label>
                <div className="relative">
                    <Calendar
                        aria-hidden="true"
                        className="w-4 h-4 text-[#D25026] pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                    />
                    <input
                        id="omset-date-picker"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => {
                            if (e.target.value) {
                                onSelectDate(e.target.value);
                                onPeriodApplied?.();
                            }
                        }}
                        className="w-full lg:min-w-[180px] min-h-[44px] pl-9 pr-3 bg-white hover:border-slate-300 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 shadow-2xs transition-colors [color-scheme:light] focus:outline-none focus:ring-2 focus:ring-[#D25026]/25 focus:border-[#D25026]"
                    />
                </div>
            </div>
        );
    }

    if (timeView === "yearly") {
        return (
            <SelectField
                id="omset-year-select"
                label="Tahun"
                value={selectedYear}
                onChange={(val) => handleYearChange(Number(val))}
                className={cn("w-full lg:w-[140px]", className)}
            >
                {years.map((y) => (
                    <option key={y} value={y}>
                        {y}
                    </option>
                ))}
            </SelectField>
        );
    }

    if (timeView === "monthly") {
        return (
            <div className={cn("grid grid-cols-2 gap-2.5 w-full lg:w-auto lg:flex", className)}>
                <SelectField
                    id="omset-month-year"
                    label="Tahun"
                    value={selectedYear}
                    onChange={(val) => handleYearChange(Number(val))}
                    className="lg:w-[115px]"
                >
                    {years.map((y) => (
                        <option key={y} value={y}>
                            {y}
                        </option>
                    ))}
                </SelectField>
                <SelectField
                    id="omset-month-select"
                    label="Bulan"
                    value={selectedMonth}
                    onChange={(val) => handleMonthChange(Number(val))}
                    className="lg:w-[150px]"
                >
                    {monthOptions.map((m) => (
                        <option key={m.value} value={m.value}>
                            {m.label}
                        </option>
                    ))}
                </SelectField>
            </div>
        );
    }

    return (
        <div className={cn("grid grid-cols-2 gap-2.5 w-full lg:w-auto lg:flex", className)}>
            <SelectField
                id="omset-week-year"
                label="Tahun"
                value={selectedYear}
                onChange={(val) => handleYearChange(Number(val))}
                className="lg:w-[110px]"
            >
                {years.map((y) => (
                    <option key={y} value={y}>
                        {y}
                    </option>
                ))}
            </SelectField>
            <SelectField
                id="omset-week-month"
                label="Bulan"
                value={selectedMonth}
                onChange={(val) => handleMonthChange(Number(val))}
                className="lg:w-[140px]"
            >
                {monthOptions.map((m) => (
                    <option key={m.value} value={m.value}>
                        {m.label}
                    </option>
                ))}
            </SelectField>
            <SelectField
                id="omset-week-select"
                label="Minggu"
                value={activeWeekRef}
                onChange={(val) => {
                    onSelectDate(val);
                    onPeriodApplied?.();
                }}
                className="col-span-2 lg:col-span-1 lg:w-[175px]"
            >
                {weekOptions.map((w) => (
                    <option key={w.refDate} value={w.refDate}>
                        {w.label}
                    </option>
                ))}
            </SelectField>
        </div>
    );
}
