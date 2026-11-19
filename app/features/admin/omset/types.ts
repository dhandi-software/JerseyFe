export type TimeView = "daily" | "weekly" | "monthly" | "yearly" | "all";

export interface MonthOption {
    value: number;
    label: string;
    shortLabel?: string;
}

export interface WeekOption {
    index: number;
    label: string;
    dateRange: string;
    startDate: string;
    endDate: string;
    refDate: string;
}

export interface FinanceSummaryData {
    totalPemasukan: number;
    totalPengeluaran: number;
    netProfit: number;
    orderPemasukan: number;
    manualPemasukan: number;
    bahanPengeluaran: number;
    manualPengeluaran: number;
    transactionCount: number;
    pemasukanCount: number;
    pengeluaranCount: number;
}

export interface FinanceInventorySummary {
    nilaiPersediaan: number;
    activeBahanCount: number;
}

export interface FinancePeriodInfo {
    periodType: string;
    date?: string;
    month?: number;
    year?: number;
    startDate?: string;
    endDate?: string;
    label: string;
    slug: string;
}

export interface FinanceTransactionRow {
    id: string;
    rawId: number;
    source: "ORDER" | "BAHAN_BAKU" | "MANUAL";
    type: "PEMASUKAN" | "PENGELUARAN";
    category: string;
    categoryLabel?: string;
    title: string;
    description: string | null;
    amount: number;
    transactionDate: string;
    dateWib: string;
    paymentMethod: string | null;
    buktiNotaUrl: string | null;
    actorName: string;
    editable: boolean;
}

export type BahanKetersediaanStatus = "Tersedia" | "Menipis" | "Habis";

export interface BahanPerformanceRow {
    id: number;
    kode: string;
    nama: string;
    status: BahanKetersediaanStatus | string;
    imageUrl?: string | null;
    buktiNotaUrl?: string | null;
    hargaBeli: number;
    hargaJual: number;
    totalDibeli: number;
    totalModal: number;
    nilaiAset: number;
    sisaStok: number;
    pemanfaatan: number;
    totalPendapatanBahan: number;
}

export interface ExpenseBreakdownItem {
    nama: string;
    total: number;
    percentage: number;
}

export interface RevenueBreakdownItem {
    nama: string;
    total: number;
    percentage: number;
}

export interface SalesDataItem {
    name: string;
    label?: string;
    key?: string;
    pv: number;
    pemasukan: number;
    pengeluaran: number;
    net: number;
}

export interface BestMonth {
    month: string;
    year: string;
    pv: number;
}

export interface BestYear {
    year: string;
    totalRevenue: number;
    totalQuantity: number;
}

export interface SalesDataMap {
    daily: SalesDataItem[];
    weekly: SalesDataItem[];
    monthly: SalesDataItem[];
    yearly: SalesDataItem[];
    lifetime: SalesDataItem[];
}

export interface OmsetStatsData {
    totalCustomer: number;
    totalStaff: number;
    totalAdmin: number;
    totalRevenue: number;
    salesData: SalesDataMap;
    bestMonth: BestMonth;
    bestYear: BestYear;
}

export type PieChartMode = "pemasukan" | "pengeluaran" | "arus_kas";
