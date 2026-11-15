import { useState, useEffect, useRef, useCallback } from "react";
import { orderService } from "~/services/orderService";
import { adminApi } from "~/api/admin";
import { useAuth } from "~/hooks/useAuth";
import { sortPlayersBySize } from "~/lib/sizeUtils";
import { generateInvoicePDF } from "~/lib/pdfHelper";
import type {
    DesainOrderItem,
    DesainFilterTab,
    DesainSortOption,
    DesainConfirmModalState,
    UseDashboardDesainReturn,
    BahanItem,
} from "~/types";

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
    const [uploading, setUploading] = useState(false);
    const [isPrinting, setIsPrinting] = useState(false);
    const [toast, setToast] = useState<{
        title: string;
        variant: "success" | "destructive";
    } | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [windowDragging, setWindowDragging] = useState(false);
    const [confirmModal, setConfirmModal] = useState<DesainConfirmModalState>({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {},
    });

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
                            designer: o.designerName || user?.nama || user?.username || "Tim Desain",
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
    }, [user?.id, user?.nama, user?.username]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchQuery(searchInput);
            setDebouncedSearchQuery(searchInput);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchInput]);

    // Auto-expand member row when search query matches a player's name or jersey number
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

        // Default: queue priority
        if (a.status === "SELESAI" && b.status !== "SELESAI") return 1;
        if (b.status === "SELESAI" && a.status !== "SELESAI") return -1;

        if (!a.queueNumber) return 1;
        if (!b.queueNumber) return -1;
        return String(a.queueNumber).localeCompare(String(b.queueNumber));
    });

    const requestConfirmation = (
        title: string,
        message: string,
        onConfirm: () => void
    ) => {
        setConfirmModal({
            isOpen: true,
            title,
            message,
            onConfirm,
        });
    };

    const handlePrintInvoice = async () => {
        if (!selectedOrder) return;
        setIsPrinting(true);
        try {
            await generateInvoicePDF(selectedOrder);
        } catch (error) {
            console.error("Failed to generate invoice PDF:", error);
            setToast({ title: "Gagal mencetak invoice PDF", variant: "destructive" });
        } finally {
            setIsPrinting(false);
        }
    };

    const handleUpdateStatus = (
        id: number,
        newStatus: string,
        isWorking?: boolean
    ) => {
        let msg = "";
        if (newStatus === "LAYOUT")
            msg =
                "Apakah Anda yakin ingin menyelesaikan desain dan melanjutkan ke tahap Layout?";
        else if (newStatus === "PRINT")
            msg =
                "Apakah Anda yakin ingin menyelesaikan Layout dan melanjutkan ke cetak kain?";
        else if (newStatus === "FINISHING")
            msg =
                "Apakah Anda yakin ingin menyelesaikan Print dan melanjutkan ke Finishing?";
        else if (newStatus === "SELESAI")
            msg =
                "Apakah Anda yakin ingin menyelesaikan produksi pesanan ini?";
        else if (isWorking)
            msg = "Apakah Anda yakin ingin mulai mengerjakan pesanan ini?";
        else
            msg = `Apakah Anda yakin ingin mengubah status pesanan ini ke ${newStatus}?`;

        requestConfirmation(
            "Konfirmasi Perubahan Status",
            msg,
            async () => {
                try {
                    await orderService.updateOrderStatus(
                        id,
                        newStatus,
                        undefined,
                        isWorking
                    );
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
                    setToast({
                        title: "Status pesanan berhasil diperbarui",
                        variant: "success",
                    });
                } catch (error) {
                    console.error("Error updating status:", error);
                    setToast({
                        title: "Gagal memperbarui status",
                        variant: "destructive",
                    });
                } finally {
                    setConfirmModal((prev) => ({ ...prev, isOpen: false }));
                }
            }
        );
    };

    const handleCancelMockup = async () => {
        if (!selectedOrder) return;
        requestConfirmation(
            "Batalkan Kirim Mockup",
            "Apakah Anda yakin ingin membatalkan atau menarik kembali mockup ini agar dapat diunggah ulang?",
            async () => {
                try {
                    await orderService.cancelMockup(selectedOrder.rawId);
                    setOrders((prev) =>
                        prev.map((o) =>
                            o.rawId === selectedOrder.rawId
                                ? {
                                      ...o,
                                      designStatus: "PENDING",
                                      mockupUrl: null,
                                  }
                                : o
                        )
                    );
                    setSelectedOrder((prev) =>
                        prev
                            ? {
                                  ...prev,
                                  designStatus: "PENDING",
                                  mockupUrl: null,
                              }
                            : null
                    );
                    setToast({
                        title: "Pengiriman mockup berhasil dibatalkan",
                        variant: "success",
                    });
                } catch (error) {
                    console.error("Gagal membatalkan mockup:", error);
                    setToast({
                        title: "Gagal membatalkan mockup",
                        variant: "destructive",
                    });
                } finally {
                    setConfirmModal((prev) => ({ ...prev, isOpen: false }));
                }
            }
        );
    };

    const handleUploadMockup = async (
        fileOrEvent: File | React.ChangeEvent<HTMLInputElement>
    ) => {
        let file: File | undefined;
        if (fileOrEvent instanceof File) {
            file = fileOrEvent;
        } else if (fileOrEvent && "target" in fileOrEvent) {
            file = fileOrEvent.target.files?.[0];
        }
        if (!file || !selectedOrder) return;
        setUploading(true);
        try {
            const updated = await orderService.uploadMockup(
                selectedOrder.rawId,
                file
            );
            setOrders((prev) =>
                prev.map((o) =>
                    o.rawId === selectedOrder.rawId
                        ? {
                              ...o,
                              mockupUrl: updated.mockupUrl,
                              designStatus: updated.designStatus,
                              designFeedback: null,
                          }
                        : o
                )
            );
            setSelectedOrder((prev) =>
                prev
                    ? {
                          ...prev,
                          mockupUrl: updated.mockupUrl,
                          designStatus: updated.designStatus,
                          designFeedback: null,
                      }
                    : null
            );
            setToast({
                title: "Mockup berhasil diunggah dan dikirim",
                variant: "success",
            });
        } catch (error) {
            console.error("Gagal mengupload mockup:", error);
            setToast({
                title: "Gagal mengunggah mockup",
                variant: "destructive",
            });
        } finally {
            setUploading(false);
        }
    };

    const handleCancelLayout = async () => {
        if (!selectedOrder) return;
        requestConfirmation(
            "Batalkan Kirim Layout",
            "Apakah Anda yakin ingin membatalkan atau menarik kembali layout ini agar dapat diunggah ulang?",
            async () => {
                try {
                    await orderService.cancelLayout(selectedOrder.rawId);
                    setOrders((prev) =>
                        prev.map((o) =>
                            o.rawId === selectedOrder.rawId
                                ? {
                                      ...o,
                                      layoutStatus: "PENDING",
                                      layoutUrl: null,
                                  }
                                : o
                        )
                    );
                    setSelectedOrder((prev) =>
                        prev
                            ? {
                                  ...prev,
                                  layoutStatus: "PENDING",
                                  layoutUrl: null,
                              }
                            : null
                    );
                    setToast({
                        title: "Pengiriman layout berhasil dibatalkan",
                        variant: "success",
                    });
                } catch (error) {
                    console.error("Gagal membatalkan layout:", error);
                    setToast({
                        title: "Gagal membatalkan layout",
                        variant: "destructive",
                    });
                } finally {
                    setConfirmModal((prev) => ({ ...prev, isOpen: false }));
                }
            }
        );
    };

    const handleUploadLayout = async (
        fileOrEvent: File | React.ChangeEvent<HTMLInputElement>
    ) => {
        let file: File | undefined;
        if (fileOrEvent instanceof File) {
            file = fileOrEvent;
        } else if (fileOrEvent && "target" in fileOrEvent) {
            file = fileOrEvent.target.files?.[0];
        }
        if (!file || !selectedOrder) return;
        setUploading(true);
        try {
            const updated = await orderService.uploadLayout(
                selectedOrder.rawId,
                file
            );
            setOrders((prev) =>
                prev.map((o) =>
                    o.rawId === selectedOrder.rawId
                        ? {
                              ...o,
                              layoutUrl: updated.layoutUrl,
                              layoutStatus: updated.layoutStatus,
                              layoutFeedback: null,
                          }
                        : o
                )
            );
            setSelectedOrder((prev) =>
                prev
                    ? {
                          ...prev,
                          layoutUrl: updated.layoutUrl,
                          layoutStatus: updated.layoutStatus,
                          layoutFeedback: null,
                      }
                    : null
            );
            setToast({
                title: "Layout berhasil diunggah dan dikirim",
                variant: "success",
            });
        } catch (error) {
            console.error("Gagal mengupload layout:", error);
            setToast({
                title: "Gagal mengunggah layout",
                variant: "destructive",
            });
        } finally {
            setUploading(false);
        }
    };

    const handleToggleMemberStatus = async (
        orderId: number,
        detailId: number,
        field: "statusBaju" | "statusCelana"
    ) => {
        let currentValue = false;
        const targetOrder =
            orders.find((o) => o.rawId === orderId) ||
            (selectedOrder?.rawId === orderId ? selectedOrder : null);
        if (targetOrder) {
            const member = (targetOrder.details || []).find((m) => m.id === detailId);
            if (member) {
                currentValue = Boolean(member[field]);
            }
        }
        const nextValue = !currentValue;

        const applyOptimistic = (order: DesainOrderItem): DesainOrderItem => ({
            ...order,
            details: (order.details || []).map((m) =>
                m.id === detailId ? { ...m, [field]: nextValue } : m
            ),
        });

        setOrders((prev) =>
            prev.map((o) => (o.rawId === orderId ? applyOptimistic(o) : o))
        );
        if (selectedOrder?.rawId === orderId) {
            setSelectedOrder((prev) => (prev ? applyOptimistic(prev) : null));
        }

        try {
            await orderService.updateMemberItemStatus(detailId, { [field]: nextValue });
            setToast({
                title: `Status ${field === "statusBaju" ? "Bahan Baju" : "Bahan Celana"} diubah ke ${nextValue ? "READY" : "BELUM"}`,
                variant: "success",
            });
        } catch (error) {
            console.error("Failed to toggle member status:", error);
            const revertOptimistic = (order: DesainOrderItem): DesainOrderItem => ({
                ...order,
                details: (order.details || []).map((m) =>
                    m.id === detailId ? { ...m, [field]: currentValue } : m
                ),
            });
            setOrders((prev) =>
                prev.map((o) => (o.rawId === orderId ? revertOptimistic(o) : o))
            );
            if (selectedOrder?.rawId === orderId) {
                setSelectedOrder((prev) => (prev ? revertOptimistic(prev) : null));
            }
            setToast({
                title: "Gagal memperbarui status bahan anggota",
                variant: "destructive",
            });
        }
    };

    const handleUpdateNotesAndVideo = async (
        orderId: number,
        payload: { videoUrl?: string; adminNote?: string; designNote?: string }
    ) => {
        try {
            const updated = await orderService.updateOrderNotesAndVideo(orderId, payload);
            setOrders((prev) =>
                prev.map((o) =>
                    o.rawId === orderId
                        ? {
                              ...o,
                              videoUrl: updated.videoUrl,
                              adminNote: updated.adminNote,
                              designNote: updated.designNote ?? o.designNote,
                          }
                        : o
                )
            );
            if (selectedOrder?.rawId === orderId) {
                setSelectedOrder((prev) =>
                    prev
                        ? {
                              ...prev,
                              videoUrl: updated.videoUrl,
                              adminNote: updated.adminNote,
                              designNote: updated.designNote ?? prev.designNote,
                          }
                        : null
                );
            }
            setToast({
                title: "Catatan internal & link video berhasil disimpan",
                variant: "success",
            });
            return true;
        } catch (error) {
            console.error("Failed to update notes & video:", error);
            setToast({
                title: "Gagal menyimpan catatan atau link video",
                variant: "destructive",
            });
            return false;
        }
    };

    const handleAddMember = async (
        orderId: number,
        memberData: {
            playerName: string;
            playerNumber?: string;
            playerSize: string;
            statusBaju?: boolean;
            statusCelana?: boolean;
        }
    ) => {
        try {
            const newDetail = await orderService.addOrderMember(orderId, memberData);
            const targetOrder =
                orders.find((o) => o.rawId === orderId) ||
                (selectedOrder?.rawId === orderId ? selectedOrder : null);
            const unitPrice =
                (newDetail as any).unitPrice ||
                (targetOrder && targetOrder.qty > 0
                    ? Math.round(targetOrder.totalAmount / targetOrder.qty)
                    : 150000);
            const calculatedTotal =
                (newDetail as any).newTotalAmount ||
                (targetOrder?.totalAmount || 0) + unitPrice;

            const applyAdd = (o: DesainOrderItem): DesainOrderItem => {
                const nextDetails = [
                    ...(o.details || []),
                    {
                        id: newDetail.id,
                        productId: newDetail.productId,
                        productTitle: newDetail.productTitle,
                        playerName: newDetail.playerName,
                        playerNumber: newDetail.playerNumber,
                        playerSize: newDetail.playerSize,
                        unitPrice: (newDetail as any).unitPrice || unitPrice,
                        statusBaju: Boolean(newDetail.statusBaju),
                        statusCelana: Boolean(newDetail.statusCelana),
                    },
                ];
                const nextSubtotal =
                    (newDetail as any)?.subtotalAmount !== undefined
                        ? (newDetail as any).subtotalAmount
                        : (o.subtotalAmount || o.totalAmount || 0) + unitPrice;
                const nextRemaining =
                    (newDetail as any)?.remainingAmount !== undefined
                        ? (newDetail as any).remainingAmount
                        : o.paymentType === "DP"
                          ? Math.max(0, calculatedTotal - (o.paidAmount || 0))
                          : o.remainingAmount;
                return {
                    ...o,
                    qty: nextDetails.length,
                    totalAmount: calculatedTotal,
                    subtotalAmount: nextSubtotal,
                    remainingAmount: nextRemaining,
                    details: nextDetails,
                    playerInfo: sortPlayersBySize(
                        nextDetails.map((d) => ({
                            name: d.playerName || "-",
                            number: d.playerNumber || "-",
                            size: d.playerSize || "-",
                        }))
                    ),
                };
            };

            setOrders((prev) =>
                prev.map((o) => (o.rawId === orderId ? applyAdd(o) : o))
            );
            if (selectedOrder?.rawId === orderId) {
                setSelectedOrder((prev) => (prev ? applyAdd(prev) : null));
            }
            setToast({ title: "Anggota baru berhasil ditambahkan", variant: "success" });
            return true;
        } catch (error) {
            console.error("Gagal menambahkan anggota:", error);
            setToast({ title: "Gagal menambahkan anggota", variant: "destructive" });
            return false;
        }
    };

    const handleEditMember = async (
        orderId: number,
        detailId: number,
        memberData: {
            playerName?: string;
            playerNumber?: string;
            playerSize?: string;
            statusBaju?: boolean;
            statusCelana?: boolean;
        }
    ) => {
        try {
            const updated = await orderService.updateOrderMember(detailId, memberData);
            const applyEdit = (o: DesainOrderItem): DesainOrderItem => {
                const nextDetails = (o.details || []).map((m) =>
                    m.id === detailId
                        ? {
                              ...m,
                              ...updated,
                              statusBaju: Boolean(
                                  updated.statusBaju !== undefined
                                      ? updated.statusBaju
                                      : m.statusBaju
                              ),
                              statusCelana: Boolean(
                                  updated.statusCelana !== undefined
                                      ? updated.statusCelana
                                      : m.statusCelana
                              ),
                          }
                        : m
                );
                return {
                    ...o,
                    details: nextDetails,
                    playerInfo: sortPlayersBySize(
                        nextDetails.map((d) => ({
                            name: d.playerName || "-",
                            number: d.playerNumber || "-",
                            size: d.playerSize || "-",
                        }))
                    ),
                };
            };

            setOrders((prev) =>
                prev.map((o) => (o.rawId === orderId ? applyEdit(o) : o))
            );
            if (selectedOrder?.rawId === orderId) {
                setSelectedOrder((prev) => (prev ? applyEdit(prev) : null));
            }
            setToast({ title: "Data anggota berhasil diperbarui", variant: "success" });
            return true;
        } catch (error) {
            console.error("Gagal mengubah data anggota:", error);
            setToast({ title: "Gagal mengubah data anggota", variant: "destructive" });
            return false;
        }
    };

    const handleDeleteMember = async (orderId: number, detailId: number) => {
        try {
            const deletedRes = await orderService.deleteOrderMember(detailId);
            const targetOrder =
                orders.find((o) => o.rawId === orderId) ||
                (selectedOrder?.rawId === orderId ? selectedOrder : null);
            const deletedMember = (targetOrder?.details || []).find(
                (m) => m.id === detailId
            );
            const unitPrice =
                deletedMember?.unitPrice ||
                targetOrder?.materialPrice ||
                (targetOrder && targetOrder.qty > 0
                    ? Math.round(targetOrder.totalAmount / targetOrder.qty)
                    : 0);
            const deletedPayload = (deletedRes as any)?.deleted ?? deletedRes;
            const calculatedTotal =
                deletedPayload?.newTotalAmount !== undefined
                    ? deletedPayload.newTotalAmount
                    : Math.max(0, (targetOrder?.totalAmount || 0) - unitPrice);

            const applyDelete = (o: DesainOrderItem): DesainOrderItem => {
                const nextDetails = (o.details || []).filter((m) => m.id !== detailId);
                const nextSubtotal =
                    deletedPayload?.subtotalAmount !== undefined
                        ? deletedPayload.subtotalAmount
                        : Math.max(0, (o.subtotalAmount || o.totalAmount || 0) - unitPrice);
                const nextRemaining =
                    deletedPayload?.remainingAmount !== undefined
                        ? deletedPayload.remainingAmount
                        : o.paymentType === "DP"
                          ? Math.max(0, calculatedTotal - (o.paidAmount || 0))
                          : o.remainingAmount;
                return {
                    ...o,
                    qty: nextDetails.length,
                    totalAmount: calculatedTotal,
                    subtotalAmount: nextSubtotal,
                    remainingAmount: nextRemaining,
                    details: nextDetails,
                    playerInfo: sortPlayersBySize(
                        nextDetails.map((d) => ({
                            name: d.playerName || "-",
                            number: d.playerNumber || "-",
                            size: d.playerSize || "-",
                        }))
                    ),
                };
            };

            setOrders((prev) =>
                prev.map((o) => (o.rawId === orderId ? applyDelete(o) : o))
            );
            if (selectedOrder?.rawId === orderId) {
                setSelectedOrder((prev) => (prev ? applyDelete(prev) : null));
            }
            setToast({
                title: "Anggota berhasil dihapus dari pesanan",
                variant: "success",
            });
            return true;
        } catch (error) {
            console.error("Gagal menghapus anggota:", error);
            setToast({ title: "Gagal menghapus anggota", variant: "destructive" });
            return false;
        }
    };

    const canUpload = Boolean(
        selectedOrder &&
            selectedOrder.isWorking &&
            selectedOrder.status === "DESAIN" &&
            (selectedOrder.designStatus === "PENDING" ||
                selectedOrder.designStatus === "REVISI")
    );

    const canUploadLayout = Boolean(
        selectedOrder &&
            selectedOrder.status === "LAYOUT" &&
            (selectedOrder.layoutStatus === "PENDING" ||
                selectedOrder.layoutStatus === "REVISI")
    );

    useEffect(() => {
        if (!canUpload && !canUploadLayout) {
            setWindowDragging(false);
            return;
        }

        const handleDragOver = (e: DragEvent) => {
            if (e.dataTransfer?.types.includes("Files")) {
                e.preventDefault();
                setWindowDragging(true);
            }
        };

        const handleDragLeave = (e: DragEvent) => {
            e.preventDefault();
            if (
                e.relatedTarget === null ||
                e.clientX <= 0 ||
                e.clientY <= 0 ||
                e.clientX >= window.innerWidth ||
                e.clientY >= window.innerHeight
            ) {
                setWindowDragging(false);
            }
        };

        const handleDrop = (e: DragEvent) => {
            e.preventDefault();
            setWindowDragging(false);
            const files = e.dataTransfer?.files;
            if (files && files.length > 0) {
                if (canUpload) {
                    handleUploadMockup(files[0]);
                } else if (canUploadLayout) {
                    handleUploadLayout(files[0]);
                }
            }
        };

        window.addEventListener("dragover", handleDragOver);
        window.addEventListener("dragleave", handleDragLeave);
        window.addEventListener("drop", handleDrop);

        return () => {
            window.removeEventListener("dragover", handleDragOver);
            window.removeEventListener("dragleave", handleDragLeave);
            window.removeEventListener("drop", handleDrop);
        };
    }, [canUpload, canUploadLayout, selectedOrder]);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "SELESAI":
                return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "FINISHING":
                return "bg-blue-50 text-blue-700 border-blue-200";
            case "PRINT":
                return "bg-cyan-50 text-cyan-700 border-cyan-200";
            case "LAYOUT":
                return "bg-amber-50 text-amber-700 border-amber-200";
            case "DESAIN":
                return "bg-purple-50 text-purple-700 border-purple-200";
            case "DITOLAK":
                return "bg-red-50 text-red-700 border-red-200";
            case "MENUNGGU":
            default:
                return "bg-slate-50 text-slate-700 border-slate-200";
        }
    };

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
        uploading,
        isPrinting,
        toast,
        setToast,
        isDragging,
        setIsDragging,
        windowDragging,
        confirmModal,
        setConfirmModal,
        filteredOrders,
        sortedOrders,
        canUpload,
        canUploadLayout,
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
        requestConfirmation,
        getStatusStyle,
    };
}
