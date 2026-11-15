import {
    Eye,
    Search,
    Video,
    Play,
    ArrowRight,
    CheckCircle2,
    Clock,
    ShoppingBag,
    ChevronRight,
    ChevronDown,
    Users,
    Loader2,
} from "lucide-react";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Toast } from "~/components/ui/toast";
import { useDashboardDesain } from "~/hooks/useDashboardDesain";
import { OrderMembersSection } from "~/features/admin/monitoring-pesanan/components/detail/OrderMembersSection";
import {
    parseSleeveAndSize,
    findOrderBahan,
    resolveUploadImageUrl,
} from "~/features/admin/monitoring-pesanan/utils";
import type { DesainSortOption } from "~/types";
import {
    DesainDetailHeader,
    DesainReferenceNotesSection,
    DesainMockupLayoutWorkspace,
    DesainConfirmModal,
    DesainWindowDropOverlay,
} from "./components";

export function DashboardDesainMobile() {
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
            <div className="min-h-screen bg-slate-50 font-geist pb-28">
                <DesainDetailHeader
                    order={selectedOrder}
                    onBack={() => setSelectedOrder(null)}
                    isPrinting={isPrinting}
                    onPrintInvoice={handlePrintInvoice}
                    getStatusStyle={getStatusStyle}
                    variant="mobile"
                />

                <div className="px-4 py-5 space-y-5">
                    <DesainReferenceNotesSection
                        order={selectedOrder}
                        onUpdateNotesAndVideo={handleUpdateNotesAndVideo}
                        variant="mobile"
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

                    <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs">
                        <OrderMembersSection
                            order={selectedOrder}
                            variant="mobile"
                            onToggleStatus={handleToggleMemberStatus}
                            onAddMember={handleAddMember}
                            onEditMember={handleEditMember}
                            onDeleteMember={handleDeleteMember}
                        />
                    </div>
                </div>

                <div className="p-4 bg-white/95 backdrop-blur-xs border-t border-slate-200 flex flex-col gap-2.5 fixed bottom-0 left-0 right-0 z-50 shadow-lg">
                    <div className="flex gap-2">
                        {selectedOrder.status === "DESAIN" && (
                            selectedOrder.isWorking ? (
                                <button
                                    type="button"
                                    onClick={() => handleUpdateStatus(selectedOrder.rawId, "LAYOUT")}
                                    disabled={selectedOrder.designStatus !== "APPROVED"}
                                    className="flex-1 min-h-[48px] bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <span>Selesai Desain &amp; Lanjut Layout</span>
                                    <ArrowRight size={15} />
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => handleUpdateStatus(selectedOrder.rawId, "DESAIN", true)}
                                    className="flex-1 min-h-[48px] bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer"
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
                                className="flex-1 min-h-[48px] bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <span>Selesai Layout &amp; Lanjut Print</span>
                                <ArrowRight size={15} />
                            </button>
                        )}

                        {selectedOrder.status === "PRINT" && (
                            <button
                                type="button"
                                onClick={() => handleUpdateStatus(selectedOrder.rawId, "FINISHING")}
                                className="flex-1 min-h-[48px] bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <span>Selesai Print &amp; Lanjut Finishing</span>
                                <ArrowRight size={15} />
                            </button>
                        )}

                        {selectedOrder.status === "FINISHING" && (
                            <div className="w-full py-3 px-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2">
                                <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                                <span>Diserahkan ke tim gudang untuk packing &amp; finishing</span>
                            </div>
                        )}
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
        <div className="min-h-screen bg-slate-50 font-geist pb-24">
            <div className="bg-white px-6 pt-12 pb-6 border-b border-slate-100 sticky top-0 z-40">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#D25026]/10 rounded-lg">
                        <ShoppingBag className="text-[#D25026]" size={20} />
                    </div>
                    <h1 className="text-xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">
                        Management Pesanan
                    </h1>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">
                    Pantau &amp; Kelola Tugas Desain Anda
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mb-1">
                        Total Tugas
                    </p>
                    <p className="text-xl font-black text-slate-900 leading-none">{orders.length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mb-1">
                        Menunggu Kerja
                    </p>
                    <p className="text-xl font-black text-amber-500 leading-none">{waitingCount}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mb-1">
                        Sedang Diproses
                    </p>
                    <p className="text-xl font-black text-purple-600 leading-none">{processingCount}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mb-1">
                        Selesai
                    </p>
                    <p className="text-xl font-black text-emerald-600 leading-none">{completedCount}</p>
                </div>
            </div>

            <div className="px-4 mb-4 overflow-x-auto flex gap-2 pb-2 custom-scrollbar">
                {(["ALL", "WAITING", "PROCESSING", "COMPLETED"] as const).map((tab) => {
                    const labelMap = {
                        ALL: "Semua",
                        WAITING: "Menunggu",
                        PROCESSING: "Diproses",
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
                                "flex items-center gap-1.5 px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest italic whitespace-nowrap transition-all cursor-pointer min-h-[40px]",
                                isActive
                                    ? "bg-[#D25026] text-white"
                                    : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200"
                            )}
                        >
                            <span>{labelMap[tab]}</span>
                            <span
                                className={cn(
                                    "px-1.5 py-0.5 rounded-md text-[10px] leading-none",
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

            <div className="px-4 space-y-3 mb-4">
                <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Cari nama di dalam pesanan, ID, atau pelanggan..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="pl-10 pr-4 py-2.5 bg-white border-slate-200 rounded-xl w-full text-xs font-medium focus:ring-1 focus:ring-[#D25026] min-h-[44px]"
                    />
                </div>

                <div
                    ref={sortDropdownRef}
                    className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl border border-slate-200/80 justify-between relative min-h-[44px]"
                >
                    <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 italic">
                        Urutkan:
                    </span>
                    <div className="relative flex-1 text-right">
                        <button
                            type="button"
                            onClick={() => setShowSortDropdown(!showSortDropdown)}
                            className="inline-flex items-center gap-2 text-slate-700 text-[11px] font-black uppercase tracking-widest italic cursor-pointer justify-end w-full"
                        >
                            <span>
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
                            <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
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
                                            "w-full text-left px-4 py-2.5 text-[11px] font-black uppercase tracking-widest italic transition-colors hover:bg-[#FFF0EB]/50 hover:text-[#D25026] cursor-pointer",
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

            <div className="px-4 space-y-3 mt-2">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-[#D25026]" />
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest italic">
                            Memuat Pesanan...
                        </p>
                    </div>
                ) : sortedOrders.length === 0 ? (
                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 text-center space-y-3">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                            <ShoppingBag className="text-slate-200" size={32} />
                        </div>
                        <p className="text-xs font-bold text-slate-400 italic uppercase tracking-widest">
                            {orders.length === 0
                                ? "Belum ada pesanan untuk Anda"
                                : "Pesanan tidak ditemukan"}
                        </p>
                    </div>
                ) : (
                    sortedOrders.map((order) => {
                        const isExpanded = expandedOrderRowId === order.rawId;
                        const q = debouncedSearchQuery.toLowerCase().trim();
                        const matchedMembers = q
                            ? (order.details || []).filter(
                                  (d) =>
                                      d.playerName?.toLowerCase().includes(q) ||
                                      (d.playerNumber !== undefined &&
                                          String(d.playerNumber).toLowerCase().includes(q))
                              )
                            : [];
                        const matchedBahan = findOrderBahan(order, bahanList);
                        const productImageUrl = resolveUploadImageUrl(matchedBahan?.imageUrl);
                        const safeVideoHref =
                            order.videoUrl && /^https?:\/\//i.test(order.videoUrl.trim())
                                ? order.videoUrl.trim()
                                : order.videoUrl
                                  ? `https://${order.videoUrl.trim()}`
                                  : null;

                        return (
                            <div
                                key={order.rawId}
                                className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm transition-all flex flex-col gap-3 group"
                            >
                                <div
                                    onClick={() => setSelectedOrder(order)}
                                    className="flex items-center justify-between gap-3 cursor-pointer"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-12 h-12 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shrink-0 flex items-center justify-center shadow-2xs">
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
                                        <div className="flex flex-col gap-1.5 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-xs font-black text-slate-600 font-mono">
                                                    {order.id}
                                                </span>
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
                                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-black uppercase tracking-tight shadow-2xs"
                                                    >
                                                        <Video size={10} className="text-purple-600" />
                                                        <span>Video</span>
                                                    </a>
                                                )}
                                                <span
                                                    className={cn(
                                                        "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border",
                                                        getStatusStyle(order.status)
                                                    )}
                                                >
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-900 uppercase italic truncate max-w-[200px] leading-tight">
                                                    {order.customer}
                                                </p>
                                                <p className="text-xs font-bold text-slate-600 italic uppercase tracking-tight truncate max-w-[200px] mt-0.5">
                                                    {order.product} ({order.qty} Unit)
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 p-2.5 rounded-xl group-hover:bg-[#D25026]/10 group-hover:text-[#D25026] transition-colors shrink-0 ml-2">
                                        <ChevronRight
                                            size={18}
                                            className="text-slate-400 group-hover:text-[#D25026]"
                                        />
                                    </div>
                                </div>

                                {matchedMembers.length > 0 && (
                                    <div className="text-xs font-bold text-[#D25026] bg-[#FFF0EB] px-3 py-1.5 rounded-lg border border-[#D25026]/20">
                                        Cocok Anggota: {matchedMembers[0].playerName}{" "}
                                        {matchedMembers[0].playerNumber
                                            ? `(${matchedMembers[0].playerNumber})`
                                            : ""}
                                    </div>
                                )}

                                {order.details && order.details.length > 0 && (
                                    <div className="border-t border-slate-100 pt-2.5 space-y-2">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setExpandedOrderRowId(
                                                        isExpanded ? null : order.rawId
                                                    );
                                                }}
                                                className={cn(
                                                    "flex-1 min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider italic transition-all border cursor-pointer",
                                                    isExpanded
                                                        ? "bg-[#D25026] text-white border-[#D25026]"
                                                        : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                                                )}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <Users
                                                        className={cn(
                                                            "w-3.5 h-3.5",
                                                            isExpanded ? "text-white" : "text-[#D25026]"
                                                        )}
                                                    />
                                                    <span>ANGGOTA ({order.details.length})</span>
                                                </div>
                                                <ChevronDown
                                                    className={cn(
                                                        "w-3.5 h-3.5 transition-transform duration-200",
                                                        isExpanded && "rotate-180"
                                                    )}
                                                />
                                            </button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedOrder(order);
                                                }}
                                                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all px-4 rounded-xl text-xs font-black uppercase tracking-widest italic shadow-xs cursor-pointer"
                                            >
                                                <Eye size={13} /> Detail
                                            </Button>
                                        </div>

                                        {isExpanded && (
                                            <div className="space-y-2 pt-1 animate-in fade-in duration-150">
                                                {order.details.length > 3 && (
                                                    <div className="relative">
                                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                                                        <input
                                                            type="text"
                                                            value={subSearchQueries[order.rawId] || ""}
                                                            onChange={(e) =>
                                                                setSubSearch(order.rawId, e.target.value)
                                                            }
                                                            placeholder="Cari nama atau nomor..."
                                                            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#D25026] text-slate-800"
                                                        />
                                                    </div>
                                                )}

                                                <div className="space-y-1.5 max-h-[280px] overflow-y-auto custom-scrollbar pr-1">
                                                    {(() => {
                                                        const subQ = (
                                                            subSearchQueries[order.rawId] ||
                                                            q ||
                                                            ""
                                                        )
                                                            .toLowerCase()
                                                            .trim();
                                                        const memberList = order.details.filter((m) => {
                                                            if (!subQ) return true;
                                                            return (
                                                                (m.playerName &&
                                                                    m.playerName
                                                                        .toLowerCase()
                                                                        .includes(subQ)) ||
                                                                (m.playerNumber !== undefined &&
                                                                    String(m.playerNumber)
                                                                        .toLowerCase()
                                                                        .includes(subQ)) ||
                                                                (m.playerSize &&
                                                                    m.playerSize
                                                                        .toLowerCase()
                                                                        .includes(subQ))
                                                            );
                                                        });

                                                        if (memberList.length === 0) {
                                                            return (
                                                                <p className="text-center py-4 text-xs font-bold text-slate-400 italic uppercase">
                                                                    Tidak ada anggota yang cocok
                                                                </p>
                                                            );
                                                        }

                                                        return memberList.map((m, idx) => {
                                                            const { size, sleeve } = parseSleeveAndSize(
                                                                m.playerSize || ""
                                                            );
                                                            const isMemberMatched =
                                                                subQ &&
                                                                ((m.playerName &&
                                                                    m.playerName
                                                                        .toLowerCase()
                                                                        .includes(subQ)) ||
                                                                    (m.playerNumber !== undefined &&
                                                                        String(m.playerNumber)
                                                                            .toLowerCase()
                                                                            .includes(subQ)));
                                                            return (
                                                                <div
                                                                    key={m.id || idx}
                                                                    className={cn(
                                                                        "p-2.5 rounded-xl text-xs border border-slate-150 space-y-2",
                                                                        isMemberMatched
                                                                            ? "bg-[#FFF0EB]/70 border-[#D25026]/30"
                                                                            : "bg-slate-50/70"
                                                                    )}
                                                                >
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="flex items-center gap-2 min-w-0">
                                                                            <span className="text-[11px] font-black text-slate-400 font-mono w-4 shrink-0">
                                                                                {idx + 1}.
                                                                            </span>
                                                                            <div className="truncate">
                                                                                <p
                                                                                    className={cn(
                                                                                        "font-black uppercase italic truncate text-xs",
                                                                                        isMemberMatched
                                                                                            ? "text-[#D25026]"
                                                                                            : "text-slate-900"
                                                                                    )}
                                                                                >
                                                                                    {m.playerName || "Tanpa Nama"}
                                                                                </p>
                                                                                <p className="text-[10px] text-slate-400 font-medium">
                                                                                    {m.productTitle || order.product}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                                                            <span className="font-mono font-black text-xs bg-slate-100 text-slate-900 px-2.5 py-1 rounded-lg border border-slate-200 min-w-[32px] text-center shadow-2xs">
                                                                                {m.playerNumber || "-"}
                                                                            </span>
                                                                            <span className="font-black text-xs bg-orange-50 text-[#D25026] px-2 py-1 rounded-lg uppercase border border-orange-100 min-w-[28px] text-center shadow-2xs">
                                                                                {size}
                                                                            </span>
                                                                            <span className="font-black text-[10px] bg-slate-900 text-white px-2 py-1 rounded-lg uppercase tracking-tight shadow-2xs">
                                                                                {sleeve}
                                                                            </span>
                                                                        </div>
                                                                    </div>

                                                                    <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 justify-end">
                                                                        <button
                                                                            type="button"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                if (m.id)
                                                                                    handleToggleMemberStatus(
                                                                                        order.rawId,
                                                                                        m.id,
                                                                                        "statusBaju"
                                                                                    );
                                                                            }}
                                                                            className={cn(
                                                                                "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border shadow-2xs active:scale-95 min-h-[36px]",
                                                                                m.statusBaju
                                                                                    ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                                                                    : "bg-white text-slate-500 border-slate-200"
                                                                            )}
                                                                            title="Ubah status baju"
                                                                        >
                                                                            <span className="text-slate-400 font-semibold lowercase">
                                                                                baju:
                                                                            </span>
                                                                            {m.statusBaju ? (
                                                                                <>
                                                                                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                                                                    <span>READY</span>
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <Clock className="w-3 h-3 text-slate-400" />
                                                                                    <span>BELUM</span>
                                                                                </>
                                                                            )}
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                if (m.id)
                                                                                    handleToggleMemberStatus(
                                                                                        order.rawId,
                                                                                        m.id,
                                                                                        "statusCelana"
                                                                                    );
                                                                            }}
                                                                            className={cn(
                                                                                "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border shadow-2xs active:scale-95 min-h-[36px]",
                                                                                m.statusCelana
                                                                                    ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                                                                    : "bg-white text-slate-500 border-slate-200"
                                                                            )}
                                                                            title="Ubah status celana"
                                                                        >
                                                                            <span className="text-slate-400 font-semibold lowercase">
                                                                                celana:
                                                                            </span>
                                                                            {m.statusCelana ? (
                                                                                <>
                                                                                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                                                                    <span>READY</span>
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <Clock className="w-3 h-3 text-slate-400" />
                                                                                    <span>BELUM</span>
                                                                                </>
                                                                            )}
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
                                )}
                            </div>
                        );
                    })
                )}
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
