import { useNavigate } from "react-router";
import { PlusCircle, ShoppingBag, ChevronDown } from "lucide-react";
import { useDashboard } from "~/hooks";
import {
    DashboardRecentCustomers,
    DashboardGrowthChart,
    DashboardNewOrders
} from "./components";

export function DashboardMobile() {
    const navigate = useNavigate();
    const {
        isMounted,
        loading,
        timeView,
        setTimeView,
        selectedYear,
        setSelectedYear,
        selectedMonth,
        setSelectedMonth,
        showDropdown,
        setShowDropdown,
        showYearDropdown,
        setShowYearDropdown,
        showMonthDropdown,
        setShowMonthDropdown,
        dropdownRef,
        yearDropdownRef,
        monthDropdownRef,
        years,
        filteredMonths,
        statsData,
        activeData,
        currentTotal,
        chartScrollRef
    } = useDashboard();

    return (
        <div className="w-full min-h-full bg-[#FAFAFA] flex flex-col gap-4 p-4">
            <section className="w-full bg-slate-950 text-white rounded-2xl p-5 space-y-4">
                <div>
                    <p className="text-xs font-semibold text-slate-400">Total Pendapatan</p>
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight mt-1 break-words">
                        {loading ? "Memuat..." : `Rp ${statsData.totalRevenue.toLocaleString("id-ID")}`}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                        {statsData.totalRevenue > 0 ? "Akumulasi omset tercatat" : "Belum ada data transaksi"}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                        type="button"
                        onClick={() => navigate("/admin/buat-pesanan")}
                        className="min-h-[44px] px-3 rounded-xl bg-[#D25026] text-white text-xs font-bold flex items-center justify-center gap-1.5 active:opacity-90 cursor-pointer"
                    >
                        <PlusCircle className="w-4 h-4 shrink-0" />
                        <span>Buat Pesanan</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate("/admin/monitoring-pesanan")}
                        className="min-h-[44px] px-3 rounded-xl bg-white/10 text-white border border-white/15 text-xs font-bold flex items-center justify-center gap-1.5 active:bg-white/15 cursor-pointer"
                    >
                        <ShoppingBag className="w-4 h-4 shrink-0" />
                        <span>Cek Pesanan</span>
                    </button>
                </div>
            </section>

            <section className="grid grid-cols-3 gap-2.5">
                <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 truncate">Customer</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                        {loading ? "..." : statsData.totalCustomer}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 truncate">Desainer</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                        {loading ? "..." : statsData.totalStaff}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 truncate">Gudang</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                        {loading ? "..." : statsData.totalAdmin}
                    </p>
                </div>
            </section>

            <DashboardNewOrders newOrders={statsData.newOrders} />

            <details className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                <summary className="list-none flex items-center justify-between px-4 min-h-[52px] cursor-pointer select-none">
                    <span className="text-sm font-bold text-slate-900">Grafik Pertumbuhan Omset</span>
                    <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t border-slate-100">
                    <DashboardGrowthChart
                        timeView={timeView}
                        setTimeView={setTimeView}
                        selectedYear={selectedYear}
                        setSelectedYear={setSelectedYear}
                        selectedMonth={selectedMonth}
                        setSelectedMonth={setSelectedMonth}
                        showDropdown={showDropdown}
                        setShowDropdown={setShowDropdown}
                        showYearDropdown={showYearDropdown}
                        setShowYearDropdown={setShowYearDropdown}
                        showMonthDropdown={showMonthDropdown}
                        setShowMonthDropdown={setShowMonthDropdown}
                        dropdownRef={dropdownRef}
                        yearDropdownRef={yearDropdownRef}
                        monthDropdownRef={monthDropdownRef}
                        years={years}
                        filteredMonths={filteredMonths}
                        currentTotal={currentTotal}
                        activeData={activeData}
                        statsData={statsData}
                        loading={loading}
                        isMounted={isMounted}
                        chartScrollRef={chartScrollRef}
                        isMobile={true}
                    />
                </div>
            </details>

            <DashboardRecentCustomers
                recentCustomers={statsData.recentCustomers}
                isMobile={true}
            />
        </div>
    );
}
