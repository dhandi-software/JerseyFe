import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "~/lib/utils";

export type BahanStatus = "Tersedia" | "Menipis" | "Habis";

export interface StatusOptionConfig {
    value: BahanStatus;
    label: string;
    sublabel: string;
    description: string;
    dotColor: string;
    badgeBg: string;
    badgeText: string;
}

export const BAHAN_STATUS_CONFIGS: StatusOptionConfig[] = [
    {
        value: "Tersedia",
        label: "Tersedia",
        sublabel: "Siap Dipesan",
        description: "Stok mencukupi untuk pemesanan katalog & antrean produksi.",
        dotColor: "bg-emerald-500",
        badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
        badgeText: "Siap Dipesan",
    },
    {
        value: "Menipis",
        label: "Tipis / Menipis",
        sublabel: "Stok Terbatas",
        description: "Sisa kuantiti kain terbatas di gudang, butuh konfirmasi ketersediaan.",
        dotColor: "bg-amber-500",
        badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
        badgeText: "Stok Terbatas",
    },
    {
        value: "Habis",
        label: "Habis",
        sublabel: "Tidak Dapat Dipesan",
        description: "Kain kosong dari supplier atau belum direstock, tidak dapat dipilih pelanggan.",
        dotColor: "bg-rose-500",
        badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
        badgeText: "Tidak Dapat Dipesan",
    },
];

interface BahanStatusSelectProps {
    value: string;
    onChange: (value: string) => void;
    id?: string;
    disabled?: boolean;
    className?: string;
}

export function BahanStatusSelect({
    value,
    onChange,
    id = "status-bahan",
    disabled = false,
    className,
}: BahanStatusSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const activeConfig =
        BAHAN_STATUS_CONFIGS.find((cfg) => cfg.value === value) ||
        BAHAN_STATUS_CONFIGS[0];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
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

    const handleSelect = (newValue: BahanStatus) => {
        onChange(newValue);
        setIsOpen(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            setIsOpen(false);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen((prev) => !prev);
        }
    };

    return (
        <div ref={containerRef} className={cn("relative w-full", className)}>
            {/* Trigger Button */}
            <button
                type="button"
                id={id}
                role="combobox"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                disabled={disabled}
                onClick={() => !disabled && setIsOpen((prev) => !prev)}
                onKeyDown={handleKeyDown}
                className={cn(
                    "w-full h-11 px-3.5 pr-10 bg-white border rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer select-none",
                    isOpen
                        ? "border-slate-900 ring-2 ring-slate-900/10 shadow-sm"
                        : "border-slate-300 hover:border-slate-400",
                    disabled && "opacity-50 cursor-not-allowed bg-slate-50",
                )}
            >
                <div className="flex items-center gap-2.5 min-w-0">
                    <span
                        className={cn(
                            "w-2.5 h-2.5 rounded-full shrink-0",
                            activeConfig.dotColor,
                        )}
                        aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-slate-900 truncate">
                        {activeConfig.label}{" "}
                        <span className="text-slate-500 font-normal">
                            ({activeConfig.sublabel})
                        </span>
                    </span>
                </div>

                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center text-slate-500">
                    <ChevronDown
                        className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            isOpen && "rotate-180 text-slate-900",
                        )}
                    />
                </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div
                    role="listbox"
                    aria-label="Daftar Status Ketersediaan Bahan"
                    className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100 animate-in fade-in-50 zoom-in-95 duration-150"
                >
                    <div className="p-1.5 space-y-1">
                        {BAHAN_STATUS_CONFIGS.map((item) => {
                            const isSelected = item.value === value;
                            return (
                                <button
                                    key={item.value}
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    onClick={() => handleSelect(item.value)}
                                    className={cn(
                                        "w-full p-2.5 sm:p-3 rounded-lg text-left flex items-start justify-between gap-3 transition-colors cursor-pointer group",
                                        isSelected
                                            ? "bg-slate-50 text-slate-950"
                                            : "hover:bg-slate-50 text-slate-800",
                                    )}
                                >
                                    <div className="flex items-start gap-3 min-w-0">
                                        <div className="pt-1 shrink-0">
                                            <span
                                                className={cn(
                                                    "block w-2.5 h-2.5 rounded-full",
                                                    item.dotColor,
                                                )}
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div className="space-y-0.5 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-sm font-bold text-slate-900">
                                                    {item.label}
                                                </span>
                                                <span
                                                    className={cn(
                                                        "text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full border",
                                                        item.badgeBg,
                                                    )}
                                                >
                                                    {item.badgeText}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="shrink-0 pt-0.5 pl-1">
                                        {isSelected && (
                                            <Check className="w-4 h-4 text-slate-900" />
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
