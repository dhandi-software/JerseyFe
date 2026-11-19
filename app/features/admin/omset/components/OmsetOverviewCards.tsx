import type {
    FinanceInventorySummary,
    FinanceSummaryData,
    OmsetStatsData,
    TimeView,
} from "~/types";

const ICON_REVENUE = "/assets/omset/94ecbbd03135938aa9c0795e942d7a286678eaee.svg";
const ICON_EXPENSE = "/assets/omset/6e226518f9d9c915e00daa59ae688b74926e1f6a.svg";
const ICON_PROFIT = "/assets/omset/394bd9b03b35ff4efadff1d5a578907a325712e5.svg";
const ICON_INVENTORY = "/assets/omset/b9415c5324798f204720729d887b118c70e2e7d9.svg";

interface OmsetOverviewCardsProps {
    summary?: FinanceSummaryData;
    inventorySummary?: FinanceInventorySummary;
    statsData: OmsetStatsData;
    currentTotal: number;
    timeView: TimeView;
}

function formatRupiah(amount: number): string {
    const rounded = Math.round(Number(amount) || 0);
    const absFormatted = Math.abs(rounded).toLocaleString("id-ID");
    return rounded < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

export function OmsetOverviewCards({
    summary,
    inventorySummary,
    statsData,
    currentTotal,
}: OmsetOverviewCardsProps) {
    const totalPendapatan = summary ? summary.totalPemasukan : currentTotal || statsData.totalRevenue;
    const totalPengeluaran = summary ? summary.totalPengeluaran : 0;
    const labaBersih = summary ? summary.netProfit : totalPendapatan - totalPengeluaran;
    const nilaiPersediaan = inventorySummary ? inventorySummary.nilaiPersediaan : 0;
    const activeBahanCount = inventorySummary ? inventorySummary.activeBahanCount : 0;

    const expenseRatioPct =
        totalPendapatan > 0
            ? ((totalPengeluaran / totalPendapatan) * 100).toFixed(1).replace(".", ",")
            : "0";
    const netMarginPct =
        totalPendapatan > 0
            ? ((labaBersih / totalPendapatan) * 100).toFixed(1)
            : "0.0";

    const pemasukanCount = summary?.pemasukanCount ?? 0;

    return (
        <section
            aria-label="Ringkasan keuangan"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[14px] w-full pt-[30px]"
        >
            <article className="bg-white border border-[#e3e9ee] rounded-[13px] p-[20px] shadow-[0px_1px_1px_rgba(18,40,62,0.02)] flex flex-col items-start">
                <div className="pb-[20px]">
                    <div className="bg-[#e6f6f0] grid place-items-center rounded-[10px] size-[38px]">
                        <img
                            src={ICON_REVENUE}
                            alt=""
                            width={20}
                            height={20}
                            className="block shrink-0"
                        />
                    </div>
                </div>
                <p className="font-['DM_Sans'] font-medium text-[12px] leading-[18px] text-[#4a5b6c]">
                    Total pendapatan
                </p>
                <div className="pt-[6px] pb-[8px] w-full">
                    <p className="font-['Manrope'] font-bold text-[22px] sm:text-[23.64px] leading-[28.37px] tracking-[-0.83px] text-[#14283e] truncate">
                        {formatRupiah(totalPendapatan)}
                    </p>
                </div>
                <p className="font-['DM_Sans'] font-semibold text-[11px] leading-[16.5px] text-[#0b7a59]">
                    {pemasukanCount > 0
                        ? `${pemasukanCount} transaksi pesanan masuk`
                        : "Belum ada pemasukan pada periode ini"}
                </p>
            </article>

            <article className="bg-white border border-[#e3e9ee] rounded-[13px] p-[20px] shadow-[0px_1px_1px_rgba(18,40,62,0.02)] flex flex-col items-start">
                <div className="pb-[20px]">
                    <div className="bg-[#fff1df] grid place-items-center rounded-[10px] size-[38px]">
                        <img
                            src={ICON_EXPENSE}
                            alt=""
                            width={20}
                            height={20}
                            className="block shrink-0"
                        />
                    </div>
                </div>
                <p className="font-['DM_Sans'] font-medium text-[12px] leading-[18px] text-[#4a5b6c]">
                    Total pengeluaran
                </p>
                <div className="pt-[6px] pb-[8px] w-full">
                    <p className="font-['Manrope'] font-bold text-[22px] sm:text-[23.64px] leading-[28.37px] tracking-[-0.83px] text-[#14283e] truncate">
                        {formatRupiah(totalPengeluaran)}
                    </p>
                </div>
                <p className="font-['DM_Sans'] font-semibold text-[11px] leading-[16.5px] text-[#4a5b6c]">
                    {totalPendapatan > 0
                        ? `${expenseRatioPct}% dari pendapatan`
                        : totalPengeluaran > 0
                            ? "Modal pembelian bahan baku"
                            : "Belum ada pengeluaran tercatat"}
                </p>
            </article>

            <article className="bg-white border border-[#e3e9ee] rounded-[13px] p-[20px] shadow-[0px_1px_1px_rgba(18,40,62,0.02)] flex flex-col items-start">
                <div className="pb-[20px]">
                    <div className="bg-[#eaf1fb] grid place-items-center rounded-[10px] size-[38px]">
                        <img
                            src={ICON_PROFIT}
                            alt=""
                            width={20}
                            height={20}
                            className="block shrink-0"
                        />
                    </div>
                </div>
                <p className="font-['DM_Sans'] font-medium text-[12px] leading-[18px] text-[#4a5b6c]">
                    Laba bersih
                </p>
                <div className="pt-[6px] pb-[8px] w-full">
                    <p className="font-['Manrope'] font-bold text-[22px] sm:text-[23.64px] leading-[28.37px] tracking-[-0.83px] text-[#14283e] truncate">
                        {formatRupiah(labaBersih)}
                    </p>
                </div>
                <p className="font-['DM_Sans'] font-semibold text-[11px] leading-[16.5px] text-[#4a5b6c]">
                    {totalPendapatan > 0
                        ? `Margin bersih ${netMarginPct}%`
                        : "Menunggu realisasi pendapatan"}
                </p>
            </article>

            <article className="bg-white border border-[#e3e9ee] rounded-[13px] p-[20px] shadow-[0px_1px_1px_rgba(18,40,62,0.02)] flex flex-col items-start">
                <div className="pb-[20px]">
                    <div className="bg-[#e8eef4] grid place-items-center rounded-[10px] size-[38px]">
                        <img
                            src={ICON_INVENTORY}
                            alt=""
                            width={20}
                            height={20}
                            className="block shrink-0"
                        />
                    </div>
                </div>
                <p className="font-['DM_Sans'] font-medium text-[12px] leading-[18px] text-[#4a5b6c]">
                    Nilai persediaan
                </p>
                <div className="pt-[6px] pb-[8px] w-full">
                    <p className="font-['Manrope'] font-bold text-[22px] sm:text-[23.64px] leading-[28.37px] tracking-[-0.83px] text-[#14283e] truncate">
                        {formatRupiah(nilaiPersediaan)}
                    </p>
                </div>
                <p className="font-['DM_Sans'] font-semibold text-[11px] leading-[16.5px] text-[#4a5b6c]">
                    {activeBahanCount} jenis bahan aktif
                </p>
            </article>
        </section>
    );
}
