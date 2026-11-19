export type FaqCategory =
    | "semua"
    | "pemesanan"
    | "produksi"
    | "pembayaran"
    | "pengiriman";

export interface FaqCategoryOption {
    id: FaqCategory;
    label: string;
}

export interface FaqItem {
    id: string;
    category: Exclude<FaqCategory, "semua">;
    question: string;
    answer: string;
}

export interface WorkshopStage {
    step: string;
    statusCode: string;
    title: string;
    summary: string;
    detail: string;
}
