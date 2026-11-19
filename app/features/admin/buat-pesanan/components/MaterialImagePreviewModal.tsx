import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "~/components/ui/dialog";
import type { MaterialImagePreviewModalProps } from "~/types/buatPesanan";

export function MaterialImagePreviewModal({
    preview,
    onClose,
}: MaterialImagePreviewModalProps) {
    return (
        <Dialog open={Boolean(preview)} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-5xl p-4 sm:p-6 rounded-2xl bg-white border border-neutral-200">
                <DialogHeader className="text-left space-y-1 pr-8">
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <DialogTitle className="text-base sm:text-lg font-bold text-neutral-900">
                            {preview?.title || "Preview Bahan Baju"}
                        </DialogTitle>
                        {preview?.status && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200">
                                {preview.status}
                            </span>
                        )}
                    </div>
                    <DialogDescription className="text-xs text-neutral-500">
                        Tampilan penuh foto bahan baku yang dipilih.
                    </DialogDescription>
                </DialogHeader>

                {preview?.imageUrl && (
                    <div className="mt-2 rounded-xl border border-neutral-200 bg-neutral-50 overflow-hidden flex items-center justify-center p-2">
                        <img
                            src={preview.imageUrl}
                            alt={preview.title}
                            className="max-h-[85vh] w-full object-contain rounded-lg"
                        />
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
