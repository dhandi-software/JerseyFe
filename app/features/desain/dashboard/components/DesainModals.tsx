import { UploadCloud } from "lucide-react";
import type { DesainConfirmModalState } from "~/types";

interface DesainConfirmModalProps {
    modal: DesainConfirmModalState;
    onClose: () => void;
}

export function DesainConfirmModal({ modal, onClose }: DesainConfirmModalProps) {
    if (!modal.isOpen) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-150">
            <div className="bg-white rounded-3xl w-[92vw] max-w-[440px] p-6 md:p-7 border border-slate-200 shadow-2xl space-y-5">
                <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">{modal.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{modal.message}</p>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors min-h-[44px] cursor-pointer"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        onClick={modal.onConfirm}
                        className="px-5 py-2.5 bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-bold transition-colors shadow-xs min-h-[44px] cursor-pointer"
                    >
                        Ya, Lanjutkan
                    </button>
                </div>
            </div>
        </div>
    );
}

interface DesainWindowDropOverlayProps {
    visible: boolean;
    targetLabel: string;
}

export function DesainWindowDropOverlay({ visible, targetLabel }: DesainWindowDropOverlayProps) {
    if (!visible) return null;

    return (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-[9999] flex flex-col items-center justify-center p-6 animate-in fade-in duration-150 pointer-events-none">
            <div className="max-w-md w-full border-2 border-dashed border-[#D25026] rounded-3xl p-10 bg-slate-900/90 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#D25026]/15 flex items-center justify-center text-[#D25026]">
                    <UploadCloud size={36} />
                </div>
                <div className="space-y-1.5">
                    <h3 className="text-xl font-black uppercase tracking-wide text-white">
                        Lepaskan File {targetLabel}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300">
                        Lepaskan file Anda di mana saja untuk langsung mengunggah {targetLabel.toLowerCase()} pesanan ini.
                    </p>
                </div>
                <p className="text-xs text-slate-400 font-semibold">
                    Format PNG, JPG, JPEG, atau PDF (Maks. 10MB)
                </p>
            </div>
        </div>
    );
}

