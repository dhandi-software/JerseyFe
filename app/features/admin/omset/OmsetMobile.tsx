import { useSidebar } from "~/components/ui/sidebar";
import { FinancialReportModal } from "~/components/FinancialReportModal";
import { useOmset } from "~/hooks";
import { OmsetPeriodFilterBar } from "./components/OmsetPeriodFilterBar";
import { OmsetOverviewCards } from "./components/OmsetOverviewCards";
import { OmsetChartCard } from "./components/OmsetChartCard";
import { OmsetHistoryCard } from "./components/OmsetHistoryCard";
import { OmsetTransactionTable } from "./components/OmsetTransactionTable";
import { ReceiptPreviewModal } from "./components/ReceiptPreviewModal";

export function OmsetMobile() {
    const { setOpenMobile } = useSidebar();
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
            className="w-full min-h-screen bg-[#f5f6f8] text-[#14283e] font-['DM_Sans',sans-serif] p-3 sm:p-4 pb-24 flex flex-col gap-4 focus:outline-none"
        >
            {/* Header & Filter Bar with mobile menu hamburger */}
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
                onOpenMobileMenu={() => setOpenMobile(true)}
                refreshing={refreshing}
                onRefresh={refreshDashboardData}
                lastUpdatedLabel={lastUpdatedLabel}
            />

            {/* Overview Metrics Cards */}
            <OmsetOverviewCards
                summary={summary}
                inventorySummary={inventorySummary}
                statsData={statsData}
                currentTotal={currentTotal}
                timeView={timeView}
            />

            {/* Charts Section */}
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

            {/* Material Inventory & P&L Summary */}
            <OmsetHistoryCard
                loading={loading}
                isMounted={isMounted}
                bahanPerformance={bahanPerformance}
                visibleBahan={visibleBahan}
                showAllBahan={showAllBahan}
                setShowAllBahan={setShowAllBahan}
                summary={summary}
            />

            {/* Recent Transactions Table */}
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

            {/* Footer */}
            <footer className="w-full flex flex-col items-center justify-center pt-4 pb-2 border-t border-[#e2e8f0] text-[10px] text-[#8a99a7] gap-1 text-center">
                <div className="flex items-center gap-1.5">
                    <img
                        alt=""
                        src="/assets/omset/74dc36fd579bb3139c4da34353151cac8a3b7c8f.svg"
                        className="size-3.5 shrink-0"
                    />
                    <span>FCSV Apparel Indonesia · Divisi Produksi &amp; Keuangan</span>
                </div>
                <span>Dokumen internal · Sistem Keuangan Terintegrasi</span>
            </footer>

            {/* Receipt Modal */}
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
