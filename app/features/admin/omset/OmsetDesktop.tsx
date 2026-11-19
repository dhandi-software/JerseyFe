import { FinancialReportModal } from "~/components/FinancialReportModal";
import { useOmset } from "~/hooks";
import { OmsetPeriodFilterBar } from "./components/OmsetPeriodFilterBar";
import { OmsetOverviewCards } from "./components/OmsetOverviewCards";
import { OmsetChartCard } from "./components/OmsetChartCard";
import { OmsetHistoryCard } from "./components/OmsetHistoryCard";
import { OmsetTransactionTable } from "./components/OmsetTransactionTable";
import { ReceiptPreviewModal } from "./components/ReceiptPreviewModal";

export function OmsetDesktop() {
    const {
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
        summary,
        inventorySummary,
        periodSelectorLabel,
        lastUpdatedLabel,
        statsData,
        years,
        activeData,
        currentTotal,
        filteredMonths,
        transactions,
        visibleTransactions,
        bahanPerformance,
        visibleBahan,
        expenseBreakdown,
        revenueBreakdown,
        exportOmsetPDF,
        fetchDashboardData,
        refreshDashboardData,
    } = useOmset();

    return (
        <main
            tabIndex={-1}
            className="w-full min-h-screen bg-[#f5f6f8] text-[#14283e] font-['DM_Sans',sans-serif] p-4 sm:p-6 lg:p-8 flex flex-col items-center focus:outline-none"
        >
            <div className="w-full max-w-[1600px] flex flex-col gap-6">
                {/* 1. Header & Cascading Period Filter Bar */}
                <OmsetPeriodFilterBar
                    timeView={timeView}
                    setTimeView={setTimeView}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                    selectedYear={selectedYear}
                    setSelectedYear={setSelectedYear}
                    selectedMonth={selectedMonth}
                    setSelectedMonth={setSelectedMonth}
                    years={years}
                    filteredMonths={filteredMonths}
                    periodSelectorLabel={periodSelectorLabel}
                    onOpenReportModal={() => setIsReportModalOpen(true)}
                    onExportPdf={exportOmsetPDF}
                    isExportingPdf={isExportingPdf}
                    refreshing={refreshing}
                    onRefresh={refreshDashboardData}
                    lastUpdatedLabel={lastUpdatedLabel}
                />

                {/* 2. Overview Metrics Cards */}
                <OmsetOverviewCards
                    summary={summary}
                    inventorySummary={inventorySummary}
                    statsData={statsData}
                    currentTotal={currentTotal}
                    timeView={timeView}
                />

                {/* 3. Charts Section (Area Cashflow + Donut Pemasukan/Pengeluaran/Arus Kas) */}
                <OmsetChartCard
                    loading={loading}
                    error={error}
                    isMounted={isMounted}
                    activeData={activeData}
                    timeView={timeView}
                    summary={summary}
                    expenseBreakdown={expenseBreakdown}
                    revenueBreakdown={revenueBreakdown}
                    bahanPerformance={bahanPerformance}
                    onRetry={fetchDashboardData}
                />

                {/* 4. Raw Material Availability + P&L Summary */}
                <OmsetHistoryCard
                    loading={loading}
                    isMounted={isMounted}
                    bahanPerformance={bahanPerformance}
                    visibleBahan={visibleBahan}
                    showAllBahan={showAllBahan}
                    setShowAllBahan={setShowAllBahan}
                    summary={summary}
                />

                {/* 5. Recent Transactions Table */}
                <OmsetTransactionTable
                    transactions={transactions}
                    visibleTransactions={visibleTransactions}
                    showAll={showAllTransactions}
                    onToggleShowAll={() => setShowAllTransactions(!showAllTransactions)}
                    txTypeFilter={txTypeFilter}
                    onFilterChange={setTxTypeFilter}
                    periodLabel={periodSelectorLabel}
                    onViewReceipt={(tx) => setReceiptModalTx(tx)}
                    searchInput={searchInput}
                    onSearchChange={setSearchInput}
                    isSearching={isSearching}
                />

                {/* 6. Footer (Figma Node 2:421) */}
                <footer className="w-full flex flex-col sm:flex-row items-center justify-between pt-6 pb-4 border-t border-[#e2e8f0] text-xs text-[#8a99a7] gap-3">
                    <div className="flex items-center gap-2">
                        <img
                            alt=""
                            src="/assets/omset/74dc36fd579bb3139c4da34353151cac8a3b7c8f.svg"
                            className="size-4 shrink-0"
                        />
                        <span>FCSV Apparel Indonesia · Divisi Produksi &amp; Keuangan</span>
                    </div>
                    <div className="text-right">
                        <span>Dokumen internal · Sistem Keuangan Terintegrasi</span>
                    </div>
                </footer>
            </div>

            {/* Receipt Preview Modal */}
            <ReceiptPreviewModal
                transaction={receiptModalTx}
                onClose={() => setReceiptModalTx(null)}
            />

            {/* Financial Report Modal */}
            <FinancialReportModal
                isOpen={isReportModalOpen}
                onClose={() => setIsReportModalOpen(false)}
            />
        </main>
    );
}
