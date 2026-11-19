import { useEffect } from "react";
import type { FinanceTransactionRow } from "~/types";
import { X, Download, ExternalLink, FileText } from "lucide-react";

interface ReceiptPreviewModalProps {
    transaction: FinanceTransactionRow | null;
    onClose: () => void;
}

export function ReceiptPreviewModal({ transaction, onClose }: ReceiptPreviewModalProps) {
    useEffect(() => {
        if (!transaction) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [transaction, onClose]);

    if (!transaction || !transaction.buktiNotaUrl) return null;

    const receiptUrl = transaction.buktiNotaUrl;
    const isPdf = receiptUrl.toLowerCase().endsWith(".pdf") || receiptUrl.includes(".pdf");

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="receipt-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-['DM_Sans',sans-serif]"
        >
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/50">
                    <div>
                        <h3
                            id="receipt-modal-title"
                            className="text-[#14283e] text-sm font-bold font-['Manrope',sans-serif]"
                        >
                            Bukti Nota Pengeluaran
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[320px]">
                            {transaction.title || transaction.description || "Pengeluaran"}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        aria-label="Tutup pratinjau"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content preview */}
                <div className="p-5 overflow-y-auto flex flex-col items-center justify-center bg-slate-100/50 min-h-[260px]">
                    {isPdf ? (
                        <div className="flex flex-col items-center gap-3 py-8 text-center">
                            <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200">
                                <FileText className="w-7 h-7" />
                            </div>
                            <p className="text-xs font-medium text-slate-700">
                                Berkas berformat PDF
                            </p>
                            <a
                                href={receiptUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#14283e] text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Buka di Tab Baru
                            </a>
                        </div>
                    ) : (
                        <img
                            src={receiptUrl}
                            alt={`Bukti nota ${transaction.title || transaction.description || "Pengeluaran"}`}
                            className="max-h-[50vh] w-auto max-w-full rounded-lg shadow-sm border border-slate-200 object-contain bg-white"
                        />
                    )}

                    <div className="w-full mt-4 p-3 bg-white rounded-xl border border-slate-200/80 text-xs flex justify-between items-center">
                        <span className="text-slate-500">Nominal Dicatat:</span>
                        <span className="font-bold text-[#b35d3c]">
                            Rp {Math.round(transaction.amount).toLocaleString("id-ID")}
                        </span>
                    </div>
                </div>

                {/* Footer action */}
                <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-slate-100 bg-white">
                    <a
                        href={receiptUrl}
                        download
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <Download className="w-3.5 h-3.5" />
                        Unduh Berkas
                    </a>
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-xs font-bold text-white bg-[#14283e] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
}
