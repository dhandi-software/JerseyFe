import { useState, useEffect } from "react";
import { orderService } from "~/services/orderService";
import { generateInvoicePDF } from "~/lib/pdfHelper";
import { sortPlayersBySize } from "~/lib/sizeUtils";
import type {
    DesainOrderItem,
    DesainConfirmModalState,
    DesainToastState,
    UseDesainDetailOptions,
    UseDesainDetailReturn,
} from "../types";

export function useDesainDetail({
    order,
    onOrderUpdate,
    onOrderMutate,
    onToast,
    onRequestStatusChange,
}: UseDesainDetailOptions): UseDesainDetailReturn {
    const [uploading, setUploading] = useState(false);
    const [isPrinting, setIsPrinting] = useState(false);
    const [toast, setToastState] = useState<DesainToastState | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [windowDragging, setWindowDragging] = useState(false);
    const [confirmModal, setConfirmModal] = useState<DesainConfirmModalState>({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {},
    });

    const notifyToast = (t: DesainToastState | null) => {
        setToastState(t);
        if (onToast) onToast(t);
    };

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
        if (!order) return;
        setIsPrinting(true);
        try {
            await generateInvoicePDF(order);
        } catch (error) {
            console.error("Failed to generate invoice PDF:", error);
            notifyToast({ title: "Gagal mencetak invoice PDF", variant: "destructive" });
        } finally {
            setIsPrinting(false);
        }
    };

    const handleUpdateStatus = (
        id: number,
        newStatus: string,
        isWorking?: boolean
    ) => {
        if (onRequestStatusChange) {
            onRequestStatusChange(id, newStatus, isWorking);
            return;
        }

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

        requestConfirmation("Konfirmasi Perubahan Status", msg, async () => {
            try {
                await orderService.updateOrderStatus(id, newStatus, undefined, isWorking);
                const mutator = (prev: DesainOrderItem): DesainOrderItem => ({
                    ...prev,
                    status: newStatus,
                    isWorking: isWorking !== undefined ? isWorking : prev.isWorking,
                });
                if (onOrderMutate) {
                    onOrderMutate(mutator);
                } else if (order && onOrderUpdate) {
                    onOrderUpdate(mutator(order));
                }
                notifyToast({
                    title: "Status pesanan berhasil diperbarui",
                    variant: "success",
                });
            } catch (error) {
                console.error("Error updating status:", error);
                notifyToast({
                    title: "Gagal memperbarui status",
                    variant: "destructive",
                });
            } finally {
                setConfirmModal((prev) => ({ ...prev, isOpen: false }));
            }
        });
    };

    const handleCancelMockup = async () => {
        if (!order) return;
        requestConfirmation(
            "Batalkan Kirim Mockup",
            "Apakah Anda yakin ingin membatalkan atau menarik kembali mockup ini agar dapat diunggah ulang?",
            async () => {
                try {
                    await orderService.cancelMockup(order.rawId);
                    const mutator = (prev: DesainOrderItem): DesainOrderItem => ({
                        ...prev,
                        designStatus: "PENDING",
                        mockupUrl: null,
                    });
                    if (onOrderMutate) {
                        onOrderMutate(mutator);
                    } else if (onOrderUpdate) {
                        onOrderUpdate(mutator(order));
                    }
                    notifyToast({
                        title: "Pengiriman mockup berhasil dibatalkan",
                        variant: "success",
                    });
                } catch (error) {
                    console.error("Gagal membatalkan mockup:", error);
                    notifyToast({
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
        if (!file || !order) return;
        setUploading(true);
        try {
            const updated = await orderService.uploadMockup(order.rawId, file);
            const mutator = (prev: DesainOrderItem): DesainOrderItem => ({
                ...prev,
                mockupUrl: updated.mockupUrl,
                designStatus: updated.designStatus,
                designFeedback: null,
            });
            if (onOrderMutate) {
                onOrderMutate(mutator);
            } else if (onOrderUpdate) {
                onOrderUpdate(mutator(order));
            }
            notifyToast({
                title: "Mockup berhasil diunggah dan dikirim",
                variant: "success",
            });
        } catch (error) {
            console.error("Gagal mengupload mockup:", error);
            notifyToast({
                title: "Gagal mengunggah mockup",
                variant: "destructive",
            });
        } finally {
            setUploading(false);
        }
    };

    const handleCancelLayout = async () => {
        if (!order) return;
        requestConfirmation(
            "Batalkan Kirim Layout",
            "Apakah Anda yakin ingin membatalkan atau menarik kembali layout ini agar dapat diunggah ulang?",
            async () => {
                try {
                    await orderService.cancelLayout(order.rawId);
                    const mutator = (prev: DesainOrderItem): DesainOrderItem => ({
                        ...prev,
                        layoutStatus: "PENDING",
                        layoutUrl: null,
                    });
                    if (onOrderMutate) {
                        onOrderMutate(mutator);
                    } else if (onOrderUpdate) {
                        onOrderUpdate(mutator(order));
                    }
                    notifyToast({
                        title: "Pengiriman layout berhasil dibatalkan",
                        variant: "success",
                    });
                } catch (error) {
                    console.error("Gagal membatalkan layout:", error);
                    notifyToast({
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
        if (!file || !order) return;
        setUploading(true);
        try {
            const updated = await orderService.uploadLayout(order.rawId, file);
            const mutator = (prev: DesainOrderItem): DesainOrderItem => ({
                ...prev,
                layoutUrl: updated.layoutUrl,
                layoutStatus: updated.layoutStatus,
                layoutFeedback: null,
            });
            if (onOrderMutate) {
                onOrderMutate(mutator);
            } else if (onOrderUpdate) {
                onOrderUpdate(mutator(order));
            }
            notifyToast({
                title: "Layout berhasil diunggah dan dikirim",
                variant: "success",
            });
        } catch (error) {
            console.error("Gagal mengupload layout:", error);
            notifyToast({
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
        if (order && order.rawId === orderId) {
            const member = (order.details || []).find((m) => m.id === detailId);
            if (member) {
                currentValue = Boolean(member[field]);
            }
        }
        const nextValue = !currentValue;

        const applyOptimistic = (o: DesainOrderItem): DesainOrderItem => ({
            ...o,
            details: (o.details || []).map((m) =>
                m.id === detailId ? { ...m, [field]: nextValue } : m
            ),
        });

        if (onOrderMutate) {
            onOrderMutate(applyOptimistic);
        } else if (order && onOrderUpdate) {
            onOrderUpdate(applyOptimistic(order));
        }

        try {
            await orderService.updateMemberItemStatus(detailId, { [field]: nextValue });
            notifyToast({
                title: `Status ${field === "statusBaju" ? "Bahan Baju" : "Bahan Celana"} diubah ke ${nextValue ? "READY" : "BELUM"}`,
                variant: "success",
            });
        } catch (error) {
            console.error("Failed to toggle member status:", error);
            const revertOptimistic = (o: DesainOrderItem): DesainOrderItem => ({
                ...o,
                details: (o.details || []).map((m) =>
                    m.id === detailId ? { ...m, [field]: currentValue } : m
                ),
            });
            if (onOrderMutate) {
                onOrderMutate(revertOptimistic);
            } else if (order && onOrderUpdate) {
                onOrderUpdate(revertOptimistic(order));
            }
            notifyToast({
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
            const mutator = (prev: DesainOrderItem): DesainOrderItem => ({
                ...prev,
                videoUrl: updated.videoUrl,
                adminNote: updated.adminNote,
                designNote: updated.designNote ?? prev.designNote,
            });
            if (onOrderMutate) {
                onOrderMutate(mutator);
            } else if (order && onOrderUpdate) {
                onOrderUpdate(mutator(order));
            }
            notifyToast({
                title: "Catatan internal & link video berhasil disimpan",
                variant: "success",
            });
            return true;
        } catch (error) {
            console.error("Failed to update notes & video:", error);
            notifyToast({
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
            const unitPrice =
                (newDetail as any).unitPrice ||
                (order && order.qty > 0
                    ? Math.round(order.totalAmount / order.qty)
                    : 150000);
            const calculatedTotal =
                (newDetail as any).newTotalAmount ||
                (order?.totalAmount || 0) + unitPrice;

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

            if (onOrderMutate) {
                onOrderMutate(applyAdd);
            } else if (order && onOrderUpdate) {
                onOrderUpdate(applyAdd(order));
            }
            notifyToast({ title: "Anggota baru berhasil ditambahkan", variant: "success" });
            return true;
        } catch (error) {
            console.error("Gagal menambahkan anggota:", error);
            notifyToast({ title: "Gagal menambahkan anggota", variant: "destructive" });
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

            if (onOrderMutate) {
                onOrderMutate(applyEdit);
            } else if (order && onOrderUpdate) {
                onOrderUpdate(applyEdit(order));
            }
            notifyToast({ title: "Data anggota berhasil diperbarui", variant: "success" });
            return true;
        } catch (error) {
            console.error("Gagal mengubah data anggota:", error);
            notifyToast({ title: "Gagal mengubah data anggota", variant: "destructive" });
            return false;
        }
    };

    const handleDeleteMember = async (orderId: number, detailId: number) => {
        try {
            const deletedRes = await orderService.deleteOrderMember(detailId);
            const deletedMember = (order?.details || []).find((m) => m.id === detailId);
            const unitPrice =
                deletedMember?.unitPrice ||
                order?.materialPrice ||
                (order && order.qty > 0
                    ? Math.round(order.totalAmount / order.qty)
                    : 0);
            const deletedPayload = (deletedRes as any)?.deleted ?? deletedRes;
            const calculatedTotal =
                deletedPayload?.newTotalAmount !== undefined
                    ? deletedPayload.newTotalAmount
                    : Math.max(0, (order?.totalAmount || 0) - unitPrice);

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

            if (onOrderMutate) {
                onOrderMutate(applyDelete);
            } else if (order && onOrderUpdate) {
                onOrderUpdate(applyDelete(order));
            }
            notifyToast({
                title: "Anggota berhasil dihapus dari pesanan",
                variant: "success",
            });
            return true;
        } catch (error) {
            console.error("Gagal menghapus anggota:", error);
            notifyToast({ title: "Gagal menghapus anggota", variant: "destructive" });
            return false;
        }
    };

    const canUpload = Boolean(
        order &&
            order.isWorking &&
            order.status === "DESAIN" &&
            (order.designStatus === "PENDING" || order.designStatus === "REVISI")
    );

    const canUploadLayout = Boolean(
        order &&
            order.status === "LAYOUT" &&
            (order.layoutStatus === "PENDING" || order.layoutStatus === "REVISI")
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
    }, [canUpload, canUploadLayout, order]);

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
        uploading,
        isPrinting,
        toast,
        setToast: setToastState,
        isDragging,
        setIsDragging,
        windowDragging,
        confirmModal,
        setConfirmModal,
        canUpload,
        canUploadLayout,
        requestConfirmation,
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
    };
}
