import { useState, useEffect, useRef, useCallback } from "react";
import { orderService } from "~/services/orderService";
import { adminApi } from "~/api/admin";
import { useAuth } from "~/hooks/useAuth";
import { sortPlayersBySize } from "~/lib/sizeUtils";
import { useDesainDetail } from "./useDesainDetail";
import type {
    DesainOrderItem,
    DesainFilterTab,
    DesainSortOption,
    UseDashboardDesainReturn,
} from "../types";
import type { BahanItem } from "~/types/monitoringPesanan";

export function useDashboardDesain(): UseDashboardDesainReturn {
    const { user } = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const sortDropdownRef = useRef<HTMLDivElement>(null);
    const [orders, setOrders] = useState<DesainOrderItem[]>([]);
    const [bahanList, setBahanList] = useState<BahanItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState<DesainOrderItem | null>(null);
    const [filterTab, setFilterTab] = useState<DesainFilterTab>("ALL");
    const [searchInput, setSearchInput] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState<DesainSortOption>("queue");
    const [showSortDropdown, setShowSortDropdown] = useState(false);
    const [expandedOrderRowId, setExpandedOrderRowId] = useState<number | null>(null);
    const [subSearchQueries, setSubSearchQueries] = useState<Record<number, string>>({});
    const [debouncedSubSearchQueries, setDebouncedSubSearchQueries] = useState<Record<number, string>>({});

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                sortDropdownRef.current &&
                !sortDropdownRef.current.contains(event.target as Node)
            ) {
                setShowSortDropdown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSubSearchQueries(subSearchQueries);
        }, 200);
        return () => clearTimeout(handler);
    }, [subSearchQueries]);

    const setSubSearch = useCallback((orderId: number, query: string) => {
        setSubSearchQueries((prev) => ({ ...prev, [orderId]: query }));
    }, []);

    useEffect(() => {
        const fetchInitialData = async () => {
            if (!user?.id) return;
            try {
                const [ordersResult, bahanResult] = await Promise.allSettled([
                    orderService.getDesignerOrders(user.id),
                    adminApi.getBahanBaju(),
                ]);

                if (
                    bahanResult.status === "fulfilled" &&
                    bahanResult.value?.status === "success" &&
                    Array.isArray(bahanResult.value.data)
                ) {
                    setBahanList(bahanResult.value.data);
                }

                if (ordersResult.status === "fulfilled") {
                    const data = ordersResult.value;
                    const formattedOrders: DesainOrderItem[] = data.map((o: any) => {
                        const details = Array.isArray(o.details)
                            ? o.details.map((d: any) => ({
                                  id: d.id,
                                  productId: d.productId,
                                  productTitle: d.productTitle,
                                  playerName: d.playerName || "",
                                  playerNumber: d.playerNumber || "",
                                  playerSize: d.playerSize || "",
                                  unitPrice: d.unitPrice,
                                  statusBaju: Boolean(d.statusBaju),
                                  statusCelana: Boolean(d.statusCelana),
                              }))
                            : [];

                        return {
                            id: o.orderId,
                            rawId: o.id,
                            customer: o.customerName || "Pelanggan",
                            customerId: o.customerId,
                            customerPhone: o.customerPhone || null,
                            designer: o.designerName || user?.name || (user as any)?.nama || user?.username || "Tim Desain",
                            product:
                                o.materialName ||
                                (details.length > 0 && details[0].productTitle
                                    ? details[0].productTitle
                                    : "Custom Jersey"),
                            productId:
                                o.materialId ??
                                (details.length > 0 && details[0].productId
                                    ? details[0].productId
                                    : null),
                            qty: details.length,
                            status: o.status,
                            queueNumber: o.queueNumber,
                            isWorking: Boolean(o.isWorking),
                            mockupUrl: o.mockupUrl,
                            designStatus: o.designStatus,
                            designFeedback: o.designFeedback,
                            layoutUrl: o.layoutUrl,
                            layoutStatus: o.layoutStatus,
                            layoutFeedback: o.layoutFeedback,
                            printUrl: o.printUrl,
                            finishingUrl: o.finishingUrl,
                            date: new Date(o.createdAt).toISOString().split("T")[0],
                            dateTime: new Date(o.createdAt).toLocaleString("id-ID", {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                            }),
                            createdAt: o.createdAt,
                            details,
                            playerInfo: sortPlayersBySize(
                                details.map((d: any) => ({
                                    name: d.playerName || "-",
                                    number: d.playerNumber || "-",
                                    size: d.playerSize || "-",
                                }))
                            ),
                            designNote: o.designNote,
                            adminNote: o.adminNote,
                            designUrl: o.designUrl,
                            videoUrl: o.videoUrl,
                            paymentType: o.paymentType,
                            paidAmount: o.paidAmount,
                            remainingAmount: o.remainingAmount,
                            totalAmount: Number(o.totalAmount) || 0,
                            subtotalAmount: o.subtotalAmount,
                            discount: o.discount,
                            materialId: o.materialId,
                            materialName: o.materialName,
                            materialPrice: o.materialPrice,
                            shippingMethod: o.shippingMethod,
                            shippingAddress: o.shippingAddress,
                            payments: o.payments || [],
                        };
                    });
                    setOrders(formattedOrders);
                }
            } catch (error) {
                console.error("Error fetching designer orders:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchInitialData();
    }, [user?.id, user?.name, user?.username]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchQuery(searchInput);
            setDebouncedSearchQuery(searchInput);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchInput]);

    // Auto-expand member row when search query matches player info
    useEffect(() => {
        const q = debouncedSearchQuery.toLowerCase().trim();
        if (q) {
            const matched = orders.find((o) =>
                (o.details || []).some(
                    (d) =>
                        d.playerName?.toLowerCase().includes(q) ||
                        (d.playerNumber !== undefined &&
                            String(d.playerNumber).toLowerCase().includes(q))
                )
            );
            if (matched) {
                setExpandedOrderRowId(matched.rawId);
            }
        }
    }, [debouncedSearchQuery, orders]);

    const filteredOrders = orders.filter((order) => {
        const q = searchQuery.toLowerCase().trim();
        const matchId = order.id.toLowerCase().includes(q);
        const matchCustomer = order.customer.toLowerCase().includes(q);
        const matchProduct = order.product.toLowerCase().includes(q);
        const matchQueue = Boolean(
            order.queueNumber && String(order.queueNumber).toLowerCase().includes(q)
        );
        const matchMember = (order.details || []).some(
            (d) =>
                (d.playerName && d.playerName.toLowerCase().includes(q)) ||
                (d.playerNumber !== undefined &&
                    String(d.playerNumber).toLowerCase().includes(q)) ||
                (d.playerSize && d.playerSize.toLowerCase().includes(q))
        );

        const matchesSearch =
            !q || matchId || matchCustomer || matchProduct || matchQueue || matchMember;

        if (!matchesSearch) return false;

        if (filterTab === "WAITING") {
            return order.status === "DESAIN" && !order.isWorking;
        }
        if (filterTab === "PROCESSING") {
            return (
                (order.status === "DESAIN" && order.isWorking) ||
                ["LAYOUT", "PRINT", "FINISHING"].includes(order.status)
            );
        }
        if (filterTab === "COMPLETED") {
            return order.status === "SELESAI";
        }
        return true;
    });

    const sortedOrders = [...filteredOrders].sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.createdAt || b.date).getTime() - new Date(a.createdAt || a.date).getTime();
        }
        if (sortBy === "oldest") {
            return new Date(a.createdAt || a.date).getTime() - new Date(b.createdAt || b.date).getTime();
        }
        if (sortBy === "name-asc") {
            return (a.customer || "").localeCompare(b.customer || "");
        }
        if (sortBy === "name-desc") {
            return (b.customer || "").localeCompare(a.customer || "");
        }
        if (sortBy === "qty-highest") {
            return (b.qty || 0) - (a.qty || 0);
        }
        if (sortBy === "qty-lowest") {
            return (a.qty || 0) - (b.qty || 0);
        }

        if (a.status === "SELESAI" && b.status !== "SELESAI") return 1;
        if (b.status === "SELESAI" && a.status !== "SELESAI") return -1;

        if (!a.queueNumber) return 1;
        if (!b.queueNumber) return -1;
        return String(a.queueNumber).localeCompare(String(b.queueNumber));
    });

    // Delegate detail operations to useDesainDetail
    const detail = useDesainDetail({
        order: selectedOrder,
        onOrderMutate: (mutator) => {
            if (!selectedOrder) return;
            const updated = mutator(selectedOrder);
            setSelectedOrder(updated);
            setOrders((prev) =>
                prev.map((o) => (o.rawId === updated.rawId ? updated : o))
            );
        },
        onRequestStatusChange: (id, newStatus, isWorking) => {
            let msg = "";
            if (newStatus === "LAYOUT") {
                msg = "Apakah Anda yakin ingin menyelesaikan desain dan melanjutkan ke tahap Layout?";
            } else if (newStatus === "PRINT") {
                msg = "Apakah Anda yakin ingin menyelesaikan Layout dan melanjutkan ke cetak kain?";
            } else if (newStatus === "FINISHING") {
                msg = "Apakah Anda yakin ingin menyelesaikan Print dan melanjutkan ke Finishing?";
            } else if (newStatus === "SELESAI") {
                msg = "Apakah Anda yakin ingin menyelesaikan produksi pesanan ini?";
            } else if (isWorking) {
                msg = "Apakah Anda yakin ingin mulai mengerjakan pesanan ini?";
            } else {
                msg = `Apakah Anda yakin ingin mengubah status pesanan ini ke ${newStatus}?`;
            }

            detail.requestConfirmation("Konfirmasi Perubahan Status", msg, async () => {
                try {
                    await orderService.updateOrderStatus(id, newStatus, undefined, isWorking);
                    setOrders((prev) =>
                        prev.map((o) =>
                            o.rawId === id
                                ? {
                                      ...o,
                                      status: newStatus,
                                      isWorking:
                                          isWorking !== undefined
                                              ? isWorking
                                              : o.isWorking,
                                  }
                                : o
                        )
                    );
                    if (selectedOrder?.rawId === id) {
                        setSelectedOrder((prev) =>
                            prev
                                ? {
                                      ...prev,
                                      status: newStatus,
                                      isWorking:
                                          isWorking !== undefined
                                              ? isWorking
                                              : prev.isWorking,
                                  }
                                : null
                        );
                    }
                    detail.setToast({
                        title: "Status pesanan berhasil diperbarui",
                        variant: "success",
                    });
                } catch (error) {
                    console.error("Error updating status:", error);
                    detail.setToast({
                        title: "Gagal memperbarui status",
                        variant: "destructive",
                    });
                } finally {
                    detail.setConfirmModal((prev) => ({ ...prev, isOpen: false }));
                }
            });
        },
    });

    return {
        user,
        fileInputRef,
        orders,
        bahanList,
        loading,
        selectedOrder,
        setSelectedOrder,
        filterTab,
        setFilterTab,
        searchInput,
        setSearchInput,
        searchQuery,
        setSearchQuery,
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
        filteredOrders,
        sortedOrders,
        // Spread cleanly from useDesainDetail
        uploading: detail.uploading,
        isPrinting: detail.isPrinting,
        toast: detail.toast,
        setToast: detail.setToast,
        isDragging: detail.isDragging,
        setIsDragging: detail.setIsDragging,
        windowDragging: detail.windowDragging,
        confirmModal: detail.confirmModal,
        setConfirmModal: detail.setConfirmModal,
        canUpload: detail.canUpload,
        canUploadLayout: detail.canUploadLayout,
        handlePrintInvoice: detail.handlePrintInvoice,
        handleUpdateStatus: detail.handleUpdateStatus,
        handleCancelMockup: detail.handleCancelMockup,
        handleUploadMockup: detail.handleUploadMockup,
        handleCancelLayout: detail.handleCancelLayout,
        handleUploadLayout: detail.handleUploadLayout,
        handleToggleMemberStatus: detail.handleToggleMemberStatus,
        handleUpdateNotesAndVideo: detail.handleUpdateNotesAndVideo,
        handleAddMember: detail.handleAddMember,
        handleEditMember: detail.handleEditMember,
        handleDeleteMember: detail.handleDeleteMember,
        requestConfirmation: detail.requestConfirmation,
        getStatusStyle: detail.getStatusStyle,
    };
}
