import { Fragment } from "react";
import { Eye, ChevronLeft, ChevronDown, Search, Video, Play, ArrowRight, CheckCircle2, ShoppingBag } from "lucide-react";
import { cn, formatRupiah } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Toast } from "~/components/ui/toast";
import { useDashboardDesain } from "~/hooks/useDashboardDesain";
import { OrderMembersSection } from "~/features/admin/monitoring-pesanan/components/detail/OrderMembersSection";
import { OrderMembersSubTable } from "~/features/admin/monitoring-pesanan/components/OrderMembersSubTable";
import { findOrderBahan, resolveUploadImageUrl } from "~/features/admin/monitoring-pesanan/utils";
import type { DesainSortOption } from "~/types";
import {
    DesainDetailHeader,
    DesainReferenceNotesSection,
    DesainMockupLayoutWorkspace,
    DesainConfirmModal,
    DesainWindowDropOverlay,
} from "./components";

export function DashboardDesainDesktop() {
    const {
        orders,
        bahanList,
        loading,
        selectedOrder,
        setSelectedOrder,
        filterTab,
        setFilterTab,
        searchInput,
        setSearchInput,
        debouncedSearchQuery,
        sortBy,
        setSortBy,
        showSortDropdown,
        setShowSortDropdown,
        sortDropdownRef,
        expandedOrderRowId,
        setExpandedOrderRowId,
        subSearchQueries,
        debouncedSubSearchQueries,
        setSubSearch,
        uploading,
        isPrinting,
        toast,
        setToast,
        isDragging,
        setIsDragging,
        windowDragging,
        confirmModal,
        setConfirmModal,
        sortedOrders,
        handlePrintInvoice,
        handleUpdateStatus,
        handleCancelMockup,
        handleUploadMockup,
        handleCancelLayout,
        handleUploadLayout,
        handleToggleMemberStatus,
        handleUpdateNotesAndVideo,
        handleAddMember,
        handleEditMember,
        handleDeleteMember,
        getStatusStyle,
    } = useDashboardDesain();

    const waitingCount = orders.filter((o) => o.status === "DESAIN" && !o.isWorking).length;
    const processingCount = orders.filter(
        (o) =>
            (o.status === "DESAIN" && o.isWorking) ||
            ["LAYOUT", "PRINT", "FINISHING"].includes(o.status)
    ).length;
    const completedCount = orders.filter((o) => o.status === "SELESAI").length;

    if (selectedOrder) {
        return (
            <div className="min-h-screen bg-slate-50 font-geist">
                <div className="w-full max-w-[1440px] mx-auto px-8 py-8">
                    <button
                        type="button"
                        onClick={() => setSelectedOrder(null)}
                        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-bold text-sm mb-6 group cursor-pointer min-h-[44px]"
                    >
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                        <span>Kembali ke Daftar Tugas Desain</span>
                    </button>

                    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                        <DesainDetailHeader
                            order={selectedOrder}
                            onBack={() => setSelectedOrder(null)}
                            isPrinting={isPrinting}
                            onPrintInvoice={handlePrintInvoice}
                            getStatusStyle={getStatusStyle}
                            variant="desktop"
                        />

                        <div className="p-8 bg-slate-50/70 space-y-8">
                            <DesainReferenceNotesSection
                                order={selectedOrder}
                                onUpdateNotesAndVideo={handleUpdateNotesAndVideo}
                                variant="desktop"
                            />

                            <DesainMockupLayoutWorkspace
                                order={selectedOrder}
                                uploading={uploading}
                                isDragging={isDragging}
                                setIsDragging={setIsDragging}
                                onUploadMockup={handleUploadMockup}
                                onCancelMockup={handleCancelMockup}
                                onUploadLayout={handleUploadLayout}
                                onCancelLayout={handleCancelLayout}
                            />

                            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/80 shadow-xs">
                                <OrderMembersSection
                                    order={selectedOrder}
                                    variant="desktop"
                                    onToggleStatus={handleToggleMemberStatus}
                                    onAddMember={handleAddMember}
                                    onEditMember={handleEditMember}
                                    onDeleteMember={handleDeleteMember}
                                />
                            </div>
                        </div>

                        <div className="p-6 md:px-8 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-4">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setSelectedOrder(null)}
                                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider min-h-[44px] cursor-pointer"
                            >
                                Kembali
                            </Button>

                            <div className="flex items-center gap-3">
                                {selectedOrder.status === "DESAIN" && (
                                    selectedOrder.isWorking ? (
                                        <button
                                            type="button"
                                            onClick={() => handleUpdateStatus(selectedOrder.rawId, "LAYOUT")}
                                            disabled={selectedOrder.designStatus !== "APPROVED"}
                                            className="inline-flex items-center gap-2 px-7 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] cursor-pointer shadow-xs"
                                            title={
                                                selectedOrder.designStatus !== "APPROVED"
                                                    ? "Menunggu persetujuan mockup desain dari pelanggan"
                                                    : "Lanjutkan ke tahap Layout"
                                            }
                                        >
                                            <span>Selesai Desain &amp; Lanjut Layout</span>
                                            <ArrowRight size={15} />
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => handleUpdateStatus(selectedOrder.rawId, "DESAIN", true)}
                                            className="inline-flex items-center gap-2 px-8 py-3 bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm min-h-[44px] cursor-pointer"
                                        >
                                            <Play size={14} />
                                            <span>Mulai Kerja</span>
                                        </button>
                                    )
                                )}

                                {selectedOrder.status === "LAYOUT" && (
                                    <button
                                        type="button"
                                        onClick={() => handleUpdateStatus(selectedOrder.rawId, "PRINT")}
                                        disabled={selectedOrder.layoutStatus !== "APPROVED"}
                                        className="inline-flex items-center gap-2 px-7 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] cursor-pointer shadow-xs"
                                        title={
                                            selectedOrder.layoutStatus !== "APPROVED"
                                                ? "Menunggu persetujuan layout dari pelanggan"
                                                : "Lanjutkan ke tahap Print"
                                        }
                                    >
                                        <span>Selesai Layout &amp; Lanjut Print</span>
                                        <ArrowRight size={15} />
                                    </button>
                                )}

                                {selectedOrder.status === "PRINT" && (
                                    <button
                                        type="button"
                                        onClick={() => handleUpdateStatus(selectedOrder.rawId, "FINISHING")}
                                        className="inline-flex items-center gap-2 px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px] cursor-pointer shadow-xs"
                                    >
                                        <span>Selesai Print &amp; Lanjut Finishing</span>
                                        <ArrowRight size={15} />
                                    </button>
                                )}

                                {selectedOrder.status === "FINISHING" && (
                                    <div className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold">
                                        <CheckCircle2 size={16} className="text-emerald-600" />
                                        <span>Pesanan diserahkan ke tim gudang untuk packing &amp; finishing</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <DesainConfirmModal
                    modal={confirmModal}
                    onClose={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
                />

                {toast && (
                    <Toast
                        title={toast.title}
                        variant={toast.variant}
                        onClose={() => setToast(null)}
                    />
                )}

                <DesainWindowDropOverlay
                    visible={windowDragging}
                    targetLabel={selectedOrder.status === "LAYOUT" ? "Layout" : "Mockup"}
                />
            </div>
        );
    }

    return (
        <div className="p-10 max-w-[1600px] mx-auto min-h-screen bg-slate-50 font-geist space-y-6">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter text-slate-900">
                        Management Pesanan Desain
                    </h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 italic">
                        Kelola antrean desain, layout cetak, dan kesiapan bahan anggota pesanan
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm shadow-slate-200/50">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">
                        Total Pesanan
                    </p>
                    <p className="text-3xl font-black text-slate-900">{orders.length}</p>
                </div>
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm shadow-slate-200/50">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">
                        Menunggu Kerja
                    </p>
                    <p className="text-3xl font-black text-amber-500">{waitingCount}</p>
                </div>
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm shadow-slate-200/50">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">
                        Sedang Diproses
                    </p>
                    <p className="text-3xl font-black text-purple-600">{processingCount}</p>
                </div>
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm shadow-slate-200/50">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">
                        Selesai Produksi
                    </p>
                    <p className="text-3xl font-black text-emerald-600">{completedCount}</p>
                </div>
            </div>

            <div className="flex overflow-x-auto gap-2 pb-1 custom-scrollbar">
                {(["ALL", "WAITING", "PROCESSING", "COMPLETED"] as const).map((tab) => {
                    const labelMap = {
                        ALL: "Semua",
                        WAITING: "Menunggu Kerja",
                        PROCESSING: "Sedang Diproses",
                        COMPLETED: "Selesai",
                    };
                    const countMap = {
                        ALL: orders.length,
                        WAITING: waitingCount,
                        PROCESSING: processingCount,
                        COMPLETED: completedCount,
                    };
                    const isActive = filterTab === tab;
                    return (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setFilterTab(tab)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest italic whitespace-nowrap transition-all cursor-pointer min-h-[40px]",
                                isActive
                                    ? "bg-[#D25026] text-white"
                                    : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200"
                            )}
                        >
                            <span>{labelMap[tab]}</span>
                            <span
                                className={cn(
                                    "px-2 py-0.5 rounded-lg text-[10px]",
                                    isActive
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                )}
                            >
                                {countMap[tab]}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Cari nama di dalam pesanan, ID, atau pelanggan..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="pl-11 pr-4 py-3 bg-white border-slate-200 rounded-2xl w-full text-sm font-medium focus:ring-1 focus:ring-[#D25026] min-h-[44px]"
                    />
                </div>

                <div ref={sortDropdownRef} className="flex items-center gap-3 w-full md:w-auto justify-end relative">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 italic whitespace-nowrap">
                        Urutkan:
                    </span>
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setShowSortDropdown(!showSortDropdown)}
                            className="flex items-center justify-between gap-4 bg-white border border-slate-200 px-5 py-3 rounded-2xl transition-all duration-200 min-w-[210px] text-left cursor-pointer shadow-xs text-xs font-black uppercase tracking-widest italic min-h-[44px]"
                        >
                            <span className="text-slate-700">
                                {sortBy === "queue" && "Antrean Prioritas"}
                                {sortBy === "newest" && "Terbaru (Tanggal)"}
                                {sortBy === "oldest" && "Terlama (Tanggal)"}
                                {sortBy === "name-asc" && "Customer A-Z"}
                                {sortBy === "name-desc" && "Customer Z-A"}
                                {sortBy === "qty-highest" && "Jumlah Terbanyak"}
                                {sortBy === "qty-lowest" && "Jumlah Tersedikit"}
                            </span>
                            <ChevronDown
                                className={cn(
                                    "w-3.5 h-3.5 text-slate-400 transition-transform duration-200",
                                    showSortDropdown && "rotate-180"
                                )}
                            />
                        </button>

                        {showSortDropdown && (
                            <div className="absolute right-0 mt-2 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                                {[
                                    { val: "queue", label: "Antrean Prioritas" },
                                    { val: "newest", label: "Terbaru (Tanggal)" },
                                    { val: "oldest", label: "Terlama (Tanggal)" },
                                    { val: "name-asc", label: "Customer A-Z" },
                                    { val: "name-desc", label: "Customer Z-A" },
                                    { val: "qty-highest", label: "Jumlah Terbanyak" },
                                    { val: "qty-lowest", label: "Jumlah Tersedikit" },
                                ].map((opt) => (
                                    <button
                                        key={opt.val}
                                        type="button"
                                        onClick={() => {
                                            setSortBy(opt.val as DesainSortOption);
                                            setShowSortDropdown(false);
                                        }}
                                        className={cn(
                                            "w-full text-left px-4 py-2.5 text-xs font-black uppercase tracking-widest italic transition-colors hover:bg-[#FFF0EB]/50 hover:text-[#D25026] cursor-pointer",
                                            sortBy === opt.val
                                                ? "bg-[#FFF0EB]/30 text-[#D25026] font-bold"
                                                : "text-slate-600"
                                        )}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#FAFAFA] border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-6 text-xs font-black text-slate-400 uppercase tracking-[0.2em] italic">
                                    ID Pesanan / Waktu
                                </th>
                                <th className="px-6 py-6 text-xs font-black text-slate-400 uppercase tracking-[0.2em] italic">
                                    Customer
                                </th>
                                <th className="px-6 py-6 text-xs font-black text-slate-400 uppercase tracking-[0.2em] italic">
                                    Produk
                                </th>
                                <th className="px-6 py-6 text-xs font-black text-slate-400 uppercase tracking-[0.2em] italic">
                                    QTY
                                </th>
                                <th className="px-6 py-6 text-xs font-black text-slate-400 uppercase tracking-[0.2em] italic">
                                    Status
                                </th>
                                <th className="px-6 py-6 text-xs font-black text-slate-400 uppercase tracking-[0.2em] italic text-center">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-sm">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-20 text-center text-slate-400 font-medium">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <div className="w-7 h-7 border-2 border-slate-200 border-t-[#D25026] rounded-full animate-spin" />
                                            <span className="text-xs font-black uppercase tracking-widest italic">
                                                Memuat data pesanan...
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ) : sortedOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-20 text-center text-slate-400 font-medium">
                                        <p className="text-xs font-black uppercase tracking-widest italic">
                                            {orders.length === 0
                                                ? "Belum ada pesanan untuk Anda"
                                                : "Pesanan atau anggota tidak ditemukan"}
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                sortedOrders.map((order) => {
                                    const matchedBahan = findOrderBahan(order, bahanList);
                                    const productImageUrl = resolveUploadImageUrl(matchedBahan?.imageUrl);
                                    const safeVideoHref =
                                        order.videoUrl && /^https?:\/\//i.test(order.videoUrl.trim())
                                            ? order.videoUrl.trim()
                                            : order.videoUrl
                                              ? `https://${order.videoUrl.trim()}`
                                              : null;

                                    return (
                                        <Fragment key={order.rawId}>
                                            <tr className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-5 font-bold text-slate-600 font-mono text-sm">
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <span className="text-slate-900">{order.id}</span>
                                                        {order.queueNumber && (
                                                            <span className="bg-[#D25026]/10 text-[#D25026] px-2 py-0.5 rounded text-[10px] font-black uppercase italic border border-[#D25026]/20">
                                                                Antrean: {order.queueNumber}
                                                            </span>
                                                        )}
                                                        {safeVideoHref && (
                                                            <a
                                                                href={safeVideoHref}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                onClick={(e) => e.stopPropagation()}
                                                                title="Buka Link Video"
                                                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 text-[10px] font-black uppercase tracking-tight shadow-2xs transition-colors"
                                                            >
                                                                <Video size={11} className="text-purple-600" />
                                                                <span>Video</span>
                                                            </a>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-slate-400 font-sans font-medium mt-1">
                                                        {order.dateTime}
                                                    </p>
                                                </td>
                                                <td className="px-6 py-5 font-black text-slate-900 uppercase italic text-base">
                                                    {order.customer}
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-11 h-11 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shrink-0 flex items-center justify-center shadow-2xs">
                                                            {productImageUrl ? (
                                                                <img
                                                                    src={productImageUrl}
                                                                    alt={order.product}
                                                                    className="w-full h-full object-cover"
                                                                    loading="lazy"
                                                                />
                                                            ) : (
                                                                <ShoppingBag size={18} className="text-slate-400" />
                                                            )}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-slate-900 font-bold italic text-sm truncate max-w-[200px]">
                                                                {order.product}
                                                            </p>
                                                            {matchedBahan?.harga ? (
                                                                <p className="text-[11px] font-semibold text-slate-600">
                                                                    {formatRupiah(matchedBahan.harga)} / pcs
                                                                </p>
                                                            ) : null}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 font-black text-slate-800 italic text-sm">
                                                    {order.qty} Unit
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col items-start gap-1.5">
                                                        <span
                                                            className={cn(
                                                                "px-3.5 py-1.5 rounded-xl text-xs font-black tracking-widest border uppercase inline-block",
                                                                getStatusStyle(order.status)
                                                            )}
                                                        >
                                                            {order.status}
                                                        </span>
                                                        {order.status === "DESAIN" && (
                                                            order.isWorking ? (
                                                                <span className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-purple-200 uppercase">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                                                                    Sedang Dikerjakan
                                                                </span>
                                                            ) : (
                                                                <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-slate-200 uppercase">
                                                                    Belum Mulai Kerja
                                                                </span>
                                                            )
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => setSelectedOrder(order)}
                                                            className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest italic shadow-xs cursor-pointer min-h-[40px]"
                                                        >
                                                            <Eye size={14} /> Detail
                                                        </Button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setExpandedOrderRowId(
                                                                    expandedOrderRowId === order.rawId
                                                                        ? null
                                                                        : order.rawId
                                                                )
                                                            }
                                                            className={cn(
                                                                "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest italic transition-all cursor-pointer border shadow-xs min-h-[40px]",
                                                                expandedOrderRowId === order.rawId
                                                                    ? "bg-[#D25026] text-white border-[#D25026]"
                                                                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                                                            )}
                                                        >
                                                            <span>ANGGOTA ({order.details?.length || 0})</span>
                                                            <ChevronDown
                                                                className={cn(
                                                                    "w-3.5 h-3.5 transition-transform duration-200",
                                                                    expandedOrderRowId === order.rawId && "rotate-180"
                                                                )}
                                                            />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                            {expandedOrderRowId === order.rawId && (
                                                <OrderMembersSubTable
                                                    order={order}
                                                    colSpan={6}
                                                    searchQuery={subSearchQueries[order.rawId] || ""}
                                                    onSearchChange={(val) => setSubSearch(order.rawId, val)}
                                                    debouncedQuery={
                                                        debouncedSubSearchQueries[order.rawId] ||
                                                        debouncedSearchQuery
                                                    }
                                                    onClose={() => setExpandedOrderRowId(null)}
                                                    onToggleStatus={handleToggleMemberStatus}
                                                />
                                            )}
                                        </Fragment>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <DesainConfirmModal
                modal={confirmModal}
                onClose={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
            />

            {toast && (
                <Toast
                    title={toast.title}
                    variant={toast.variant}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}
