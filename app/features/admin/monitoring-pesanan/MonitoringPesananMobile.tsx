import { useState } from "react";
import { ShoppingBag, Loader2, Eye, ChevronRight, ChevronDown, Search, Users, Video, CheckCircle2, Clock, Send } from "lucide-react";
import { cn } from "~/lib/utils";
import { Toast } from "~/components/ui/toast";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
} from "~/components/ui/pagination";
import { useMonitoringPesanan, useStorageLocations } from "~/hooks";
import { StorageLocationFilterBar, StorageLocationSelect, StorageLocationManagerModal } from "~/components/storage";
import { OrderDetailViewMobile } from "./components/OrderDetailViewMobile";
import { getStatusStyle, parseSleeveAndSize, findOrderBahan, resolveUploadImageUrl } from "./utils";
import type { MonitoringFilterTab, MonitoringSortOption } from "~/types";

const STATUS_TABS: { id: MonitoringFilterTab; label: string }[] = [
    { id: "ALL", label: "Semua" },
    { id: "MENUNGGU", label: "Menunggu" },
    { id: "DESAIN", label: "Desain" },
    { id: "LAYOUT", label: "Layout" },
    { id: "PRINT", label: "Print" },
    { id: "FINISHING", label: "Finishing" },
    { id: "SELESAI", label: "Selesai" },
    { id: "DITOLAK", label: "Ditolak" },
];

export function MonitoringPesananMobile() {
    const storageModel = useStorageLocations();
    const [handingOverId, setHandingOverId] = useState<number | null>(null);

    const {
        orders,
        loading,
        selectedOrder,
        setSelectedOrder,
        designers,
        bahanList,
        toast,
        setToast,
        filterTab,
        setFilterTab,
        locationFilter,
        setLocationFilter,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        currentPage,
        setCurrentPage,
        totalPages,
        paginatedOrders,
        getPageNumbers,
        expandedOrderRowId,
        setExpandedOrderRowId,
        subSearchQueries,
        setSubSearch,
        isPrinting,
        isUploadingProof,
        isUploadingPrint,
        isUploadingFinishing,
        isAssignModalOpen,
        setIsAssignModalOpen,
        selectedDesignerId,
        setSelectedDesignerId,
        orderToAssign,
        setOrderToAssign,
        isRecommendModalOpen,
        setIsRecommendModalOpen,
        tempRecommendedIds,
        setTempRecommendedIds,
        handlePrintInvoice,
        handleUploadProof,
        handleUploadPrint,
        handleUploadFinishing,
        handleUpdateStatus,
        handleApproveDesign,
        handleRevisiDesign,
        handleApproveLayout,
        handleRevisiLayout,
        handleSendRecommendations,
        handleToggleMemberStatus,
        handleUpdateNotesAndVideo,
        handleAddMember,
        handleEditMember,
        handleDeleteMember,
        handleUpdatePaymentDetails,
        handleAssignStorageLocation
    } = useMonitoringPesanan();

    const handleDirectHandover = async (orderId: number) => {
        if (handingOverId !== null) return;
        setHandingOverId(orderId);
        try {
            await handleUpdateStatus(orderId, "DESAIN");
        } finally {
            setHandingOverId(null);
        }
    };

    if (selectedOrder) {
        return (
            <OrderDetailViewMobile
                selectedOrder={selectedOrder}
                onClose={() => setSelectedOrder(null)}
                toast={toast}
                onCloseToast={() => setToast(null)}
                bahanList={bahanList}
                designers={designers}
                locations={storageModel.locations}
                onAssignStorageLocation={async (locId) => {
                    await handleAssignStorageLocation(selectedOrder.rawId, locId);
                    storageModel.fetchLocations();
                }}
                isRecommendModalOpen={isRecommendModalOpen}
                setIsRecommendModalOpen={setIsRecommendModalOpen}
                tempRecommendedIds={tempRecommendedIds}
                setTempRecommendedIds={setTempRecommendedIds}
                handleSendRecommendations={handleSendRecommendations}
                isPrinting={isPrinting}
                handlePrintInvoice={handlePrintInvoice}
                isUploadingProof={isUploadingProof}
                handleUploadProof={handleUploadProof}
                isUploadingPrint={isUploadingPrint}
                handleUploadPrint={handleUploadPrint}
                isUploadingFinishing={isUploadingFinishing}
                handleUploadFinishing={handleUploadFinishing}
                handleUpdateStatus={handleUpdateStatus}
                handleApproveDesign={handleApproveDesign}
                handleRevisiDesign={handleRevisiDesign}
                handleApproveLayout={handleApproveLayout}
                handleRevisiLayout={handleRevisiLayout}
                handleUpdateNotesAndVideo={handleUpdateNotesAndVideo}
                handleToggleMemberStatus={handleToggleMemberStatus}
                handleAddMember={handleAddMember}
                handleEditMember={handleEditMember}
                handleDeleteMember={handleDeleteMember}
                handleUpdatePaymentDetails={handleUpdatePaymentDetails}
                isAssignModalOpen={isAssignModalOpen}
                setIsAssignModalOpen={setIsAssignModalOpen}
                selectedDesignerId={selectedDesignerId}
                setSelectedDesignerId={setSelectedDesignerId}
                orderToAssign={orderToAssign}
                setOrderToAssign={setOrderToAssign}
            />
        );
    }

    return (
        <div className="min-h-full bg-[#FAFAFA] pb-6">
            {toast && (
                <div className="fixed top-16 left-4 right-4 z-[9999]">
                    <Toast title={toast.title} variant={toast.variant} onClose={() => setToast(null)} />
                </div>
            )}

            <div className="sticky top-14 md:top-0 z-20 bg-[#FAFAFA]/95 border-b border-slate-200/80 px-4 pt-3 pb-3 space-y-2.5">
                <div className="flex gap-2">
                    <div className="relative flex-1 min-w-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                        <Input
                            type="text"
                            placeholder="Cari nama, ID, atau pemain..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-3 min-h-[44px] bg-white border-slate-200 rounded-xl w-full text-sm font-medium focus:ring-1 focus:ring-[#D25026]"
                        />
                    </div>
                    <select
                        aria-label="Urutkan pesanan"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as MonitoringSortOption)}
                        className="min-h-[44px] max-w-[132px] px-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#D25026]"
                    >
                        <option value="newest">Terbaru</option>
                        <option value="oldest">Terlama</option>
                        <option value="name-asc">Nama A-Z</option>
                        <option value="name-desc">Nama Z-A</option>
                        <option value="price-highest">Tertinggi</option>
                        <option value="price-lowest">Terendah</option>
                        <option value="qty-highest">Qty Banyak</option>
                        <option value="qty-lowest">Qty Sedikit</option>
                    </select>
                </div>

                <div className="overflow-x-auto flex gap-1.5 pb-0.5 scrollbar-hide -mx-4 px-4">
                    {STATUS_TABS.map((tab) => {
                        const count = tab.id === "ALL"
                            ? orders.length
                            : orders.filter((o) => {
                                const status = (o.status || "").toUpperCase();
                                if (tab.id === "MENUNGGU") return status === "MENUNGGU" || status === "MENUNGGU VERIFIKASI";
                                return status === tab.id;
                            }).length;

                        const isActive = filterTab === tab.id;

                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setFilterTab(tab.id)}
                                className={cn(
                                    "flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0",
                                    isActive
                                        ? "bg-slate-950 text-white"
                                        : "bg-white text-slate-600 border border-slate-200 active:bg-slate-100"
                                )}
                            >
                                <span>{tab.label}</span>
                                {count > 0 && (
                                    <span className={cn(
                                        "px-1.5 py-0.5 rounded-md text-[11px] leading-none font-bold",
                                        isActive
                                            ? "bg-[#D25026] text-white"
                                            : "bg-slate-100 text-slate-600"
                                    )}>
                                        {count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {filterTab === "SELESAI" && (
                <div className="px-4 pt-3">
                    <StorageLocationFilterBar
                        locations={storageModel.locations}
                        selectedLocationId={locationFilter}
                        onSelectLocation={setLocationFilter}
                        onOpenManager={() => storageModel.setIsManagerOpen(true)}
                        totalOrdersInTab={orders.filter((o) => o.status === "SELESAI").length}
                        unassignedCount={orders.filter((o) => o.status === "SELESAI" && !o.storageLocationId).length}
                        variant="mobile"
                    />
                </div>
            )}

            <div className="px-4 space-y-3 pt-3">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <Loader2 className="w-7 h-7 animate-spin text-[#D25026]" />
                        <p className="text-xs font-semibold text-slate-500">Memuat pesanan...</p>
                    </div>
                ) : paginatedOrders.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl border border-slate-200/80 text-center space-y-2">
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                            <ShoppingBag className="text-slate-400" size={22} />
                        </div>
                        <p className="text-sm font-bold text-slate-700">Belum ada pesanan</p>
                        <p className="text-xs text-slate-500">Coba ganti filter status atau kata kunci pencarian.</p>
                    </div>
                ) : (
                    paginatedOrders.map((order) => {
                        const isExpanded = expandedOrderRowId === order.rawId;
                        const matchedBahan = findOrderBahan(order, bahanList);
                        const productImageUrl = resolveUploadImageUrl(matchedBahan?.imageUrl);
                        const isWaiting = (order.status || "").toUpperCase() === "MENUNGGU" || (order.status || "").toUpperCase() === "MENUNGGU VERIFIKASI";

                        return (
                            <article
                                key={order.rawId}
                                className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col gap-3"
                            >
                                <div
                                    onClick={() => setSelectedOrder(order)}
                                    className="flex items-start justify-between gap-3 cursor-pointer"
                                >
                                    <div className="flex items-start gap-3 min-w-0 flex-1">
                                        <div className="w-11 h-11 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shrink-0 flex items-center justify-center">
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
                                        <div className="min-w-0 flex-1 space-y-1">
                                            <div className="flex items-center gap-1.5 flex-wrap">
                                                <span className="text-xs font-mono font-bold text-slate-500">{order.id}</span>
                                                {order.queueNumber && (
                                                    <span className="bg-orange-50 text-[#D25026] px-1.5 py-0.5 rounded text-[11px] font-bold border border-orange-200/80">
                                                        {order.queueNumber}
                                                    </span>
                                                )}
                                                <span className={cn("px-2 py-0.5 rounded-md text-[11px] font-bold border", getStatusStyle(order.status))}>
                                                    {order.status}
                                                </span>
                                                {order.videoUrl && (
                                                    <a
                                                        href={order.videoUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                                                    >
                                                        <Video size={11} />
                                                        <span>Video</span>
                                                    </a>
                                                )}
                                            </div>

                                            <p className="text-sm font-bold text-slate-900 truncate">
                                                {order.customer || "Pelanggan"}
                                            </p>
                                            <p className="text-xs text-slate-600 truncate">
                                                {order.product} ({order.qty} pcs) ·{" "}
                                                <span className="font-bold text-slate-900">
                                                    Rp {order.totalAmount?.toLocaleString("id-ID")}
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 text-slate-400">
                                        <ChevronRight size={18} />
                                    </div>
                                </div>

                                {isWaiting && (
                                    <button
                                        type="button"
                                        disabled={handingOverId === order.rawId}
                                        onClick={() => handleDirectHandover(order.rawId)}
                                        className="w-full min-h-[44px] px-4 rounded-xl bg-[#D25026] text-white text-xs font-bold flex items-center justify-center gap-2 active:opacity-90 disabled:opacity-50 cursor-pointer"
                                    >
                                        {handingOverId === order.rawId ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Send className="w-3.5 h-3.5" />
                                        )}
                                        <span>Serahkan ke Tim Desain</span>
                                    </button>
                                )}

                                {order.status === "SELESAI" && (
                                    <div
                                        className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <span className="text-xs font-semibold text-slate-500">Lokasi Toko:</span>
                                        <StorageLocationSelect
                                            currentLocationId={order.storageLocationId}
                                            currentLocation={order.storageLocation}
                                            locations={storageModel.locations}
                                            onAssign={async (locId) => {
                                                await handleAssignStorageLocation(order.rawId, locId);
                                                storageModel.fetchLocations();
                                            }}
                                            disabled={false}
                                            size="sm"
                                        />
                                    </div>
                                )}

                                <div className="border-t border-slate-100 pt-2.5 space-y-2">
                                    <div className="flex items-center gap-2">
                                        {order.details && order.details.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setExpandedOrderRowId(isExpanded ? null : order.rawId);
                                                }}
                                                className={cn(
                                                    "flex-1 min-h-[44px] flex items-center justify-between px-3 rounded-xl text-xs font-bold transition-colors border cursor-pointer",
                                                    isExpanded
                                                        ? "bg-slate-900 text-white border-slate-900"
                                                        : "bg-slate-50 text-slate-700 border-slate-200 active:bg-slate-100"
                                                )}
                                            >
                                                <div className="flex items-center gap-1.5">
                                                    <Users className="w-3.5 h-3.5" />
                                                    <span>Anggota ({order.details.length})</span>
                                                </div>
                                                <ChevronDown className={cn("w-4 h-4 transition-transform", isExpanded && "rotate-180")} />
                                            </button>
                                        )}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedOrder(order);
                                            }}
                                            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white px-4 rounded-xl text-xs font-bold cursor-pointer flex-1"
                                        >
                                            <Eye size={14} /> Detail
                                        </Button>
                                    </div>

                                    {isExpanded && order.details && (
                                        <div className="space-y-2 pt-1">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                                                <input
                                                    type="text"
                                                    value={subSearchQueries[order.rawId] || ""}
                                                    onChange={(e) => setSubSearch(order.rawId, e.target.value)}
                                                    placeholder="Cari nama atau nomor anggota..."
                                                    className="w-full min-h-[40px] pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D25026]"
                                                />
                                            </div>

                                            <div className="space-y-1.5 max-h-[260px] overflow-y-auto custom-scrollbar pr-1">
                                                {(() => {
                                                    const subQ = (subSearchQueries[order.rawId] || "").toLowerCase().trim();
                                                    const memberList = order.details.filter((m: any) => {
                                                        if (!subQ) return true;
                                                        return (m.playerName && m.playerName.toLowerCase().includes(subQ)) ||
                                                               (m.playerNumber && m.playerNumber.toString().toLowerCase().includes(subQ)) ||
                                                               (m.playerSize && m.playerSize.toLowerCase().includes(subQ));
                                                    });

                                                    if (memberList.length === 0) {
                                                        return (
                                                            <p className="text-center py-4 text-xs font-semibold text-slate-400">
                                                                Tidak ada anggota yang cocok
                                                            </p>
                                                        );
                                                    }

                                                    return memberList.map((m: any, idx: number) => {
                                                        const { size, sleeve } = parseSleeveAndSize(m.playerSize);
                                                        return (
                                                            <div
                                                                key={m.id || idx}
                                                                className="p-2.5 rounded-xl text-xs border border-slate-200/80 bg-slate-50/70 space-y-2"
                                                            >
                                                                <div className="flex items-center justify-between gap-2">
                                                                    <div className="flex items-center gap-2 min-w-0">
                                                                        <span className="text-xs font-mono font-bold text-slate-400 shrink-0">
                                                                            {idx + 1}.
                                                                        </span>
                                                                        <p className="font-bold text-slate-900 truncate">
                                                                            {m.playerName || "Tanpa Nama"}
                                                                        </p>
                                                                    </div>
                                                                    <div className="flex items-center gap-1 shrink-0">
                                                                        <span className="font-mono font-bold bg-white text-slate-900 px-2 py-0.5 rounded border border-slate-200">
                                                                            #{m.playerNumber || "-"}
                                                                        </span>
                                                                        <span className="font-bold bg-orange-50 text-[#D25026] px-2 py-0.5 rounded border border-orange-200/80">
                                                                            {size}
                                                                        </span>
                                                                        <span className="font-semibold bg-slate-800 text-white px-2 py-0.5 rounded text-[11px]">
                                                                            {sleeve}
                                                                        </span>
                                                                    </div>
                                                                </div>

                                                                <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60">
                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            if (m.id) handleToggleMemberStatus(order.rawId, m.id, "statusBaju");
                                                                        }}
                                                                        className={cn(
                                                                            "flex-1 min-h-[36px] inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg text-xs font-bold border cursor-pointer",
                                                                            m.statusBaju
                                                                                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                                                                : "bg-white text-slate-600 border-slate-200"
                                                                        )}
                                                                    >
                                                                        {m.statusBaju ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5 text-slate-400" />}
                                                                        <span>Baju: {m.statusBaju ? "Siap" : "Belum"}</span>
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            if (m.id) handleToggleMemberStatus(order.rawId, m.id, "statusCelana");
                                                                        }}
                                                                        className={cn(
                                                                            "flex-1 min-h-[36px] inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg text-xs font-bold border cursor-pointer",
                                                                            m.statusCelana
                                                                                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                                                                : "bg-white text-slate-600 border-slate-200"
                                                                        )}
                                                                    >
                                                                        {m.statusCelana ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5 text-slate-400" />}
                                                                        <span>Celana: {m.statusCelana ? "Siap" : "Belum"}</span>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        );
                                                    });
                                                })()}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })
                )}
            </div>

            {totalPages > 1 && (
                <div className="mt-5 px-4 flex justify-center">
                    <Pagination>
                        <PaginationContent className="gap-1">
                            <PaginationItem>
                                <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (currentPage > 1) setCurrentPage(currentPage - 1);
                                    }}
                                    className={cn(
                                        "h-10 w-10 p-0 cursor-pointer hover:bg-slate-100",
                                        currentPage === 1 && "pointer-events-none opacity-40"
                                    )}
                                />
                            </PaginationItem>

                            {getPageNumbers().map((page, index) => (
                                <PaginationItem key={index}>
                                    {page === "ellipsis" ? (
                                        <PaginationEllipsis className="h-10 w-8" />
                                    ) : (
                                        <PaginationLink
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setCurrentPage(page as number);
                                            }}
                                            isActive={currentPage === page}
                                            className="h-10 w-10 p-0 cursor-pointer font-bold font-mono text-xs"
                                        >
                                            {page}
                                        </PaginationLink>
                                    )}
                                </PaginationItem>
                            ))}

                            <PaginationItem>
                                <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                                    }}
                                    className={cn(
                                        "h-10 w-10 p-0 cursor-pointer hover:bg-slate-100",
                                        currentPage === totalPages && "pointer-events-none opacity-40"
                                    )}
                                />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            )}

            <StorageLocationManagerModal
                isOpen={storageModel.isManagerOpen}
                onClose={() => storageModel.setIsManagerOpen(false)}
                locations={storageModel.locations}
                onCreate={storageModel.createLocation}
                onUpdate={storageModel.updateLocation}
                onDelete={storageModel.deleteLocation}
                loading={storageModel.loading}
            />
        </div>
    );
}
