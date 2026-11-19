import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { adminApi } from "~/api/admin";
import { downloadOmsetPDF } from "~/lib/sizeUtils";
import { MONTHS, START_YEAR } from "../constants";
import type {
    TimeView,
    OmsetStatsData,
    MonthOption,
    SalesDataItem,
    FinanceSummaryData,
    FinanceInventorySummary,
    FinancePeriodInfo,
    FinanceTransactionRow,
    BahanPerformanceRow,
    ExpenseBreakdownItem,
    RevenueBreakdownItem,
    PieChartMode,
} from "../types";

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function getWibNowParts() {
    const shifted = new Date(Date.now() + WIB_OFFSET_MS);
    const year = shifted.getUTCFullYear();
    const month = shifted.getUTCMonth() + 1;
    const day = shifted.getUTCDate();
    const hour = shifted.getUTCHours();
    const minute = shifted.getUTCMinutes();
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return { year, month, day, hour, minute, dateStr };
}

function formatWibUpdatedLabel(d = new Date()): string {
    const shifted = new Date(d.getTime() + WIB_OFFSET_MS);
    const day = String(shifted.getUTCDate()).padStart(2, "0");
    const month = SHORT_MONTHS[shifted.getUTCMonth()];
    const year = shifted.getUTCFullYear();
    const hh = String(shifted.getUTCHours()).padStart(2, "0");
    const mm = String(shifted.getUTCMinutes()).padStart(2, "0");
    return `Diperbarui ${day} ${month} ${year}, ${hh}.${mm} WIB`;
}

const DEFAULT_SUMMARY: FinanceSummaryData = {
    totalPemasukan: 0,
    totalPengeluaran: 0,
    netProfit: 0,
    orderPemasukan: 0,
    manualPemasukan: 0,
    bahanPengeluaran: 0,
    manualPengeluaran: 0,
    transactionCount: 0,
    pemasukanCount: 0,
    pengeluaranCount: 0,
};

export function useOmset() {
    const wibInit = useMemo(() => getWibNowParts(), []);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [isExportingPdf, setIsExportingPdf] = useState(false);

    // Period selection
    const [timeView, setTimeView] = useState<TimeView>("monthly");
    const [selectedDate, setSelectedDate] = useState<string>(wibInit.dateStr);
    const [selectedYear, setSelectedYear] = useState<number>(wibInit.year);
    const [selectedMonth, setSelectedMonth] = useState<number>(wibInit.month);

    // Search state with 350ms debounce
    const [searchInput, setSearchInput] = useState("");
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        if (searchInput !== debouncedSearchQuery) {
            setIsSearching(true);
        }
        const timer = setTimeout(() => {
            setDebouncedSearchQuery(searchInput);
            setIsSearching(false);
        }, 350);
        return () => clearTimeout(timer);
    }, [searchInput, debouncedSearchQuery]);

    // Modals & view options
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [showAllBahan, setShowAllBahan] = useState(false);
    const [showAllTransactions, setShowAllTransactions] = useState(false);
    const [txTypeFilter, setTxTypeFilter] = useState<"ALL" | "PEMASUKAN" | "PENGELUARAN">("ALL");
    const [receiptModalTx, setReceiptModalTx] = useState<FinanceTransactionRow | null>(null);
    const [pieChartMode, setPieChartMode] = useState<PieChartMode>("pemasukan");

    // References
    const chartScrollRef = useRef<HTMLDivElement>(null);

    // Data States
    const [summary, setSummary] = useState<FinanceSummaryData>(DEFAULT_SUMMARY);
    const [inventorySummary, setInventorySummary] = useState<FinanceInventorySummary>({
        nilaiPersediaan: 0,
        activeBahanCount: 0,
    });
    const [periodInfo, setPeriodInfo] = useState<FinancePeriodInfo | null>(null);
    const [chartData, setChartData] = useState<SalesDataItem[]>([]);
    const [transactions, setTransactions] = useState<FinanceTransactionRow[]>([]);
    const [bahanPerformance, setBahanPerformance] = useState<BahanPerformanceRow[]>([]);
    const [expenseBreakdown, setExpenseBreakdown] = useState<ExpenseBreakdownItem[]>([]);
    const [revenueBreakdown, setRevenueBreakdown] = useState<RevenueBreakdownItem[]>([]);
    const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>(() => formatWibUpdatedLabel());

    const [statsData, setStatsData] = useState<OmsetStatsData>({
        totalCustomer: 0,
        totalStaff: 0,
        totalAdmin: 0,
        totalRevenue: 0,
        salesData: {
            daily: [],
            weekly: [],
            monthly: [],
            yearly: [],
            lifetime: [],
        },
        bestMonth: { month: "-", year: "-", pv: 0 },
        bestYear: { year: "-", totalRevenue: 0, totalQuantity: 0 },
    });

    const buildQueryParams = useCallback(() => {
        const params: Record<string, any> = {};
        if (debouncedSearchQuery.trim()) {
            params.search = debouncedSearchQuery.trim();
        }
        if (timeView === "daily") {
            params.periodType = "daily";
            params.date = selectedDate;
        } else if (timeView === "weekly") {
            params.periodType = "weekly";
            params.date = selectedDate;
        } else if (timeView === "monthly") {
            params.periodType = "monthly";
            params.year = selectedYear;
            params.month = selectedMonth;
        } else if (timeView === "yearly") {
            params.periodType = "yearly";
            params.year = selectedYear;
        } else {
            params.periodType = "all";
        }
        return params;
    }, [timeView, selectedDate, selectedYear, selectedMonth, debouncedSearchQuery]);

    const fetchDashboardData = useCallback(async (isSilentRefresh = false) => {
        if (!isSilentRefresh) {
            setLoading(true);
        } else {
            setRefreshing(true);
        }
        setError(null);
        try {
            const queryParams = buildQueryParams();
            const res = await adminApi.getFinanceOverview(queryParams);
            const payload = res?.data;

            if (!payload) {
                throw new Error("Data laporan keuangan kosong");
            }

            const nextSummary: FinanceSummaryData = {
                totalPemasukan: Number(payload.summary?.totalPemasukan || 0),
                totalPengeluaran: Number(payload.summary?.totalPengeluaran || 0),
                netProfit: Number(payload.summary?.netProfit || 0),
                orderPemasukan: Number(payload.summary?.orderPemasukan || 0),
                manualPemasukan: Number(payload.summary?.manualPemasukan || 0),
                bahanPengeluaran: Number(payload.summary?.bahanPengeluaran || 0),
                manualPengeluaran: Number(payload.summary?.manualPengeluaran || 0),
                transactionCount: Number(payload.summary?.transactionCount || 0),
                pemasukanCount: Number(payload.summary?.pemasukanCount || 0),
                pengeluaranCount: Number(payload.summary?.pengeluaranCount || 0),
            };

            const nextBahan: BahanPerformanceRow[] = Array.isArray(payload.bahanPerformance)
                ? payload.bahanPerformance.map((b: any) => {
                      const sisaStok = Number(b.sisaStok) || 0;
                      const hargaBeli = Number(b.hargaBeli) || 0;
                      const hargaJual = Number(b.hargaJual) || 0;
                      const totalModal = Number(b.totalModal) || hargaBeli;
                      const nilaiAset =
                          b.nilaiAset !== undefined
                              ? Number(b.nilaiAset)
                              : totalModal;

                      return {
                          id: Number(b.id),
                          kode: b.kode || `BHN-${String(b.id).padStart(3, "0")}`,
                          nama: b.nama || "Bahan Baku",
                          status: b.status || "Tersedia",
                          imageUrl: b.imageUrl || null,
                          buktiNotaUrl: b.buktiNotaUrl || null,
                          hargaBeli,
                          hargaJual,
                          totalDibeli: Number(b.totalDibeli) || 0,
                          totalModal,
                          nilaiAset,
                          sisaStok,
                          pemanfaatan: Number(b.pemanfaatan) || 0,
                          totalPendapatanBahan: Number(b.totalPendapatanBahan) || 0,
                      };
                  })
                : [];

            const computedInvValue = nextBahan.reduce((sum, item) => sum + (Number(item.totalModal) || Number(item.nilaiAset) || 0), 0);
            const computedActiveCount = nextBahan.filter(
                (item) => item.status !== "Habis"
            ).length;

            setSummary(nextSummary);
            setInventorySummary({
                nilaiPersediaan: payload.inventorySummary?.nilaiPersediaan ?? computedInvValue,
                activeBahanCount: payload.inventorySummary?.activeBahanCount ?? computedActiveCount,
            });
            setPeriodInfo(payload.period || null);

            const mappedChart: SalesDataItem[] = Array.isArray(payload.chartData)
                ? payload.chartData.map((c: any) => ({
                      name: c.label || c.name || c.key,
                      label: c.label || c.name,
                      key: c.key,
                      pv: Number(c.pemasukan || 0),
                      pemasukan: Number(c.pemasukan || 0),
                      pengeluaran: Number(c.pengeluaran || 0),
                      net: Number(c.net || 0),
                  }))
                : [];

            setChartData(mappedChart);
            setTransactions(Array.isArray(payload.transactions) ? payload.transactions : []);
            setBahanPerformance(nextBahan);

            const rawExpenseBreakdown: ExpenseBreakdownItem[] = Array.isArray(payload.expenseBreakdown)
                ? payload.expenseBreakdown
                : [];
            setExpenseBreakdown(rawExpenseBreakdown);

            const rawRevenueBreakdown: RevenueBreakdownItem[] = Array.isArray(payload.revenueBreakdown)
                ? payload.revenueBreakdown
                : [];
            setRevenueBreakdown(rawRevenueBreakdown);

            setLastUpdatedLabel(formatWibUpdatedLabel(new Date()));

            setStatsData((prev) => ({
                ...prev,
                totalRevenue: nextSummary.totalPemasukan,
                salesData: {
                    ...prev.salesData,
                    [timeView]: mappedChart,
                },
            }));
        } catch (err: any) {
            console.error("Error fetching finance overview:", err);
            setError(err?.response?.data?.message || err?.message || "Gagal memuat data laporan keuangan");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [buildQueryParams, timeView]);

    // Initial mount and filter change fetch
    useEffect(() => {
        setIsMounted(true);
        fetchDashboardData();
    }, [fetchDashboardData]);

    // Auto-update when tab gains focus to sync real-time database changes
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                fetchDashboardData(true);
            }
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [fetchDashboardData]);

    const years = useMemo(() => {
        const currentYear = wibInit.year;
        const list: number[] = [];
        for (let y = currentYear; y >= START_YEAR; y--) {
            list.push(y);
        }
        return list;
    }, [wibInit.year]);

    const filteredMonths: MonthOption[] = useMemo(() => {
        return selectedYear === wibInit.year
            ? MONTHS.filter((m) => m.value <= wibInit.month)
            : MONTHS;
    }, [selectedYear, wibInit.year, wibInit.month]);

    const activeData: SalesDataItem[] = chartData;
    const currentTotal = summary.totalPemasukan;

    const periodSelectorLabel = useMemo(() => {
        if (timeView === "daily") {
            const [y, m, d] = selectedDate.split("-").map(Number);
            if (y && m && d) {
                return `${d} ${MONTHS[m - 1]?.label || ""} ${y}`;
            }
            return selectedDate;
        }
        if (timeView === "weekly") {
            if (periodInfo?.startDate && periodInfo?.endDate) {
                const [, m1, d1] = periodInfo.startDate.split("-").map(Number);
                const [y2, m2, d2] = periodInfo.endDate.split("-").map(Number);
                return `${d1} ${SHORT_MONTHS[(m1 || 1) - 1]} - ${d2} ${SHORT_MONTHS[(m2 || 1) - 1]} ${y2}`;
            }
            return `Minggu (${selectedDate})`;
        }
        if (timeView === "monthly") {
            const monthName = MONTHS.find((m) => m.value === selectedMonth)?.label || "Bulan";
            return `${monthName} ${selectedYear}`;
        }
        if (timeView === "yearly") {
            return `Tahun ${selectedYear}`;
        }
        return "Keseluruhan (Semua Periode)";
    }, [timeView, selectedDate, selectedMonth, selectedYear, periodInfo]);

    const filteredTransactions = useMemo(() => {
        if (txTypeFilter === "ALL") return transactions;
        return transactions.filter((t) => t.type === txTypeFilter);
    }, [transactions, txTypeFilter]);

    const visibleTransactions = useMemo(() => {
        return showAllTransactions ? filteredTransactions : filteredTransactions.slice(0, 6);
    }, [filteredTransactions, showAllTransactions]);

    const visibleBahan = useMemo(() => {
        return showAllBahan ? bahanPerformance : bahanPerformance.slice(0, 4);
    }, [bahanPerformance, showAllBahan]);

    const exportOmsetPDF = useCallback(async () => {
        if (isExportingPdf) return;
        setIsExportingPdf(true);
        try {
            const queryParams = buildQueryParams();
            const { blob, filename } = await adminApi.exportFinancePdf(queryParams);
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => window.URL.revokeObjectURL(url), 5000);
        } catch (err) {
            console.error("Fallback to client PDF generator:", err);
            downloadOmsetPDF(activeData, periodSelectorLabel, currentTotal);
        } finally {
            setIsExportingPdf(false);
        }
    }, [isExportingPdf, buildQueryParams, activeData, periodSelectorLabel, currentTotal]);

    return {
        loading,
        refreshing,
        error,
        isMounted,
        isExportingPdf,
        timeView,
        setTimeView,
        selectedDate,
        setSelectedDate,
        selectedYear,
        setSelectedYear,
        selectedMonth,
        setSelectedMonth,
        isReportModalOpen,
        setIsReportModalOpen,
        searchInput,
        setSearchInput,
        isSearching,
        showAllBahan,
        setShowAllBahan,
        showAllTransactions,
        setShowAllTransactions,
        txTypeFilter,
        setTxTypeFilter,
        receiptModalTx,
        setReceiptModalTx,
        pieChartMode,
        setPieChartMode,
        chartScrollRef,
        summary,
        inventorySummary,
        periodInfo,
        periodSelectorLabel,
        lastUpdatedLabel,
        statsData,
        years,
        activeData,
        currentTotal,
        filteredMonths,
        transactions,
        filteredTransactions,
        visibleTransactions,
        bahanPerformance,
        visibleBahan,
        expenseBreakdown,
        revenueBreakdown,
        exportOmsetPDF,
        fetchDashboardData,
        refreshDashboardData: () => fetchDashboardData(true),
    };
}

export type UseOmsetReturn = ReturnType<typeof useOmset>;
