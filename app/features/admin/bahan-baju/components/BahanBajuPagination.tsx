import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "~/lib/utils";
import type { BahanBajuPaginationProps } from "~/types/bahanBaju";

export function BahanBajuPagination({
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    pages,
    hasPrev,
    hasNext,
    itemLabel = "bahan",
    onPageChange,
    onPrev,
    onNext,
}: BahanBajuPaginationProps) {
    if (totalItems < 10 && totalPages <= 1) {
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-4 sm:flex-row sm:px-6">
            <p className="text-xs font-medium text-slate-600">
                Menampilkan{" "}
                <span className="font-bold text-slate-900">
                    {startItem}-{endItem}
                </span>{" "}
                dari{" "}
                <span className="font-bold text-slate-900">{totalItems}</span>{" "}
                {itemLabel}
            </p>

            {totalPages > 1 && (
                <nav
                    role="navigation"
                    aria-label="Navigasi halaman"
                    className="flex flex-wrap items-center justify-center gap-1.5"
                >
                    <button
                        type="button"
                        onClick={onPrev}
                        disabled={!hasPrev}
                        aria-label="Halaman sebelumnya"
                        className="inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <ChevronLeft className="h-4 w-4" />
                        <span className="hidden sm:inline">Sebelumnya</span>
                    </button>

                    {pages.map((token, idx) =>
                        token === "ellipsis" ? (
                            <span
                                key={`ellipsis-${idx}`}
                                aria-hidden="true"
                                className="inline-flex h-10 w-9 items-center justify-center text-slate-400"
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </span>
                        ) : (
                            <button
                                key={`page-${token}`}
                                type="button"
                                onClick={() => onPageChange(token)}
                                aria-current={
                                    token === currentPage ? "page" : undefined
                                }
                                title={`Data ${(token - 1) * 10 + 1}-${Math.min(token * 10, totalItems)}`}
                                className={cn(
                                    "inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
                                    token === currentPage
                                        ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900",
                                )}
                            >
                                {token}
                            </button>
                        ),
                    )}

                    <button
                        type="button"
                        onClick={onNext}
                        disabled={!hasNext}
                        aria-label="Halaman berikutnya"
                        className="inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <span className="hidden sm:inline">Berikutnya</span>
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </nav>
            )}
        </div>
    );
}
