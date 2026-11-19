import type { PlayerRow } from "./player";
import type { MaterialOption, MaterialProduct } from "./material";

export type CustomDetailItem = PlayerRow;
export type BuatPesananProduct = MaterialProduct;
export type BahanOption = MaterialOption;

export interface BuatPesananToast {
    show: boolean;
    message: string;
    variant: "success" | "destructive" | "default";
}

export interface MaterialPreviewState {
    imageUrl: string;
    title: string;
    status?: string;
}

export interface MaterialImagePreviewModalProps {
    preview: MaterialPreviewState | null;
    onClose: () => void;
}

export interface Step1ConfirmDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    customerName: string;
    activeProduct: BuatPesananProduct | null;
    isCustomMaterial: boolean;
    customMaterialName: string;
    materialPrice: number;
    totalCalculated: number;
    customDetails: CustomDetailItem[];
    pdfFile: File | null;
    onPreviewImage?: (preview: MaterialPreviewState) => void;
}
