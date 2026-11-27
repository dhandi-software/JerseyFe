import { useState } from "react";
import { ChevronLeft, ChevronDown, Loader2, Send } from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { Button } from "~/components/ui/button";
import {
    DetailHeader,
    DesignReferenceSection,
    PaymentVerificationSection,
    DesignMockupSection,
    LayoutProgressSection,
    ProductionProofSection,
    ShippingInfoSection,
    OrderMembersSection,
    AlternativeBahanAlert,
} from "./detail";
import { findOrderBahan } from "../utils";
import type { MonitoringOrder, BahanItem, DesignerItem, ToastState } from "~/types";

export interface OrderDetailViewMobileProps {
    selectedOrder: MonitoringOrder;
    onClose: () => void;
    toast: ToastState | null;
    onCloseToast: () => void;
    bahanList: BahanItem[];
    designers: DesignerItem[];
    isRecommendModalOpen: boolean;
    setIsRecommendModalOpen: (open: boolean) => void;
    tempRecommendedIds: number[];
    setTempRecommendedIds: React.Dispatch<React.SetStateAction<number[]>>;
    handleSendRecommendations: () => Promise<void>;
    isPrinting: boolean;
    handlePrintInvoice: () => Promise<void>;
    isUploadingProof: boolean;
    handleUploadProof: (e: React.ChangeEvent<HTMLInputElement>, slot?: "DP" | "FULL") => Promise<void>;
    isUploadingPrint: boolean;
    handleUploadPrint: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    isUploadingFinishing: boolean;
    handleUploadFinishing: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    handleUpdateStatus: (
        id: number,
        newStatus: string,
        designerId?: number,
        paymentConfirmation?: { paymentType?: string; paidAmount?: number; remainingAmount?: number }
    ) => Promise<void>;
    handleApproveDesign: (id: number) => Promise<void>;
    handleRevisiDesign: (id: number, feedback: string) => Promise<void>;
    handleApproveLayout: (id: number) => Promise<void>;
    handleRevisiLayout: (id: number, feedback: string) => Promise<void>;
    isAssignModalOpen: boolean;
    setIsAssignModalOpen: (open: boolean) => void;
    selectedDesignerId: number | "";
    setSelectedDesignerId: (id: number | "") => void;
    orderToAssign: number | null;
    setOrderToAssign: (id: number | null) => void;
    handleUpdateNotesAndVideo?: (orderId: number, data: { videoUrl?: string; adminNote?: string; designNote?: string }) => Promise<any>;
    handleToggleMemberStatus?: (orderId: number, detailId: number, field: "statusBaju" | "statusCelana") => void;
    handleAddMember?: (orderId: number, data: { playerName: string; playerNumber?: string; playerSize: string; statusBaju?: boolean; statusCelana?: boolean }) => Promise<any>;
    handleEditMember?: (orderId: number, detailId: number, data: { playerName?: string; playerNumber?: string; playerSize?: string; statusBaju?: boolean; statusCelana?: boolean }) => Promise<any>;
    handleDeleteMember?: (orderId: number, detailId: number) => Promise<any>;
    handleUpdatePaymentDetails?: (orderId: number, data: { paymentType?: string; paidAmount?: number; remainingAmount?: number }) => Promise<any>;
    locations?: any[];
    onAssignStorageLocation?: (locationId: number | null) => Promise<void> | void;
}

export function OrderDetailViewMobile({
    selectedOrder,
    onClose,
    toast,
    onCloseToast,
    bahanList,
    isRecommendModalOpen,
    setIsRecommendModalOpen,
    tempRecommendedIds,
    setTempRecommendedIds,
    handleSendRecommendations,
    isPrinting,
    handlePrintInvoice,
    isUploadingProof,
    handleUploadProof,
    isUploadingPrint,
    handleUploadPrint,
    isUploadingFinishing,
    handleUploadFinishing,
    handleUpdateStatus,
    handleUpdateNotesAndVideo,
    handleToggleMemberStatus,
    handleAddMember,
    handleEditMember,
    handleDeleteMember,
    handleUpdatePaymentDetails,
    locations,
    onAssignStorageLocation
}: OrderDetailViewMobileProps) {
    const currentBahan = findOrderBahan(selectedOrder, bahanList);
    const [submittingAction, setSubmittingAction] = useState<"DESAIN" | "DITOLAK" | null>(null);
    const [confirmReject, setConfirmReject] = useState(false);

    const isWaiting = (selectedOrder.status || "").toUpperCase() === "MENUNGGU"
        || (selectedOrder.status || "").toUpperCase() === "MENUNGGU VERIFIKASI";

    const runStatusAction = async (nextStatus: "DESAIN" | "DITOLAK") => {
        if (submittingAction) return;
        setSubmittingAction(nextStatus);
        try {
            await handleUpdateStatus(selectedOrder.rawId, nextStatus);
            setConfirmReject(false);
        } finally {
            setSubmittingAction(null);
        }
    };

    return (
        <div className={isWaiting ? "min-h-full bg-[#FAFAFA] pb-28" : "min-h-full bg-[#FAFAFA] pb-8"}>
            {toast && (
                <div className="fixed top-16 left-4 right-4 z-[9999]">
                    <Toast title={toast.title} variant={toast.variant} onClose={onCloseToast} />
                </div>
            )}

            <div className="p-4 space-y-3.5">
                <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950 font-bold text-sm min-h-[44px] -ml-1 px-1 cursor-pointer"
                >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Kembali ke Daftar Pesanan</span>
                </button>

                <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                    <DetailHeader
                        order={selectedOrder}
                        isPrinting={isPrinting}
                        onPrint={handlePrintInvoice}
                        variant="mobile"
                        locations={locations}
                        onAssignStorageLocation={onAssignStorageLocation}
                    />
                </div>

                <AlternativeBahanAlert
                    order={selectedOrder}
                    currentBahan={currentBahan}
                    bahanList={bahanList}
                    isRecommendModalOpen={isRecommendModalOpen}
                    setIsRecommendModalOpen={setIsRecommendModalOpen}
                    tempRecommendedIds={tempRecommendedIds}
                    setTempRecommendedIds={setTempRecommendedIds}
                    handleSendRecommendations={handleSendRecommendations}
                />

                <PaymentVerificationSection
                    order={selectedOrder}
                    isUploadingProof={isUploadingProof}
                    handleUploadProof={handleUploadProof}
                    onUpdatePayment={handleUpdatePaymentDetails}
                    variant="mobile"
                />

                {selectedOrder.status !== "MENUNGGU" && (
                    <DesignMockupSection order={selectedOrder} variant="mobile" />
                )}

                {(selectedOrder.status === "LAYOUT" || selectedOrder.layoutUrl) && (
                    <LayoutProgressSection order={selectedOrder} variant="mobile" />
                )}

                <details open className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                    <summary className="list-none flex items-center justify-between px-4 min-h-[52px] cursor-pointer select-none">
                        <span className="text-sm font-bold text-slate-900">
                            Daftar Anggota ({selectedOrder.details?.length || 0})
                        </span>
                        <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="p-4 pt-2 border-t border-slate-100">
                        <OrderMembersSection
                            order={selectedOrder}
                            variant="mobile"
                            onToggleStatus={handleToggleMemberStatus}
                            onAddMember={handleAddMember}
                            onEditMember={handleEditMember}
                            onDeleteMember={handleDeleteMember}
                        />
                    </div>
                </details>

                <details className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                    <summary className="list-none flex items-center justify-between px-4 min-h-[52px] cursor-pointer select-none">
                        <span className="text-sm font-bold text-slate-900">Referensi Desain &amp; Catatan</span>
                        <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="p-4 pt-2 border-t border-slate-100">
                        <DesignReferenceSection
                            order={selectedOrder}
                            currentBahan={currentBahan}
                            onUpdateNotesAndVideo={handleUpdateNotesAndVideo}
                            variant="mobile"
                        />
                    </div>
                </details>

                <details className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                    <summary className="list-none flex items-center justify-between px-4 min-h-[52px] cursor-pointer select-none">
                        <span className="text-sm font-bold text-slate-900">Bukti Produksi &amp; Pengiriman</span>
                        <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="p-4 pt-2 border-t border-slate-100 space-y-4">
                        <ProductionProofSection
                            order={selectedOrder}
                            isUploadingPrint={isUploadingPrint}
                            handleUploadPrint={handleUploadPrint}
                            isUploadingFinishing={isUploadingFinishing}
                            handleUploadFinishing={handleUploadFinishing}
                            variant="mobile"
                        />
                        <ShippingInfoSection
                            shippingMethod={selectedOrder.shippingMethod}
                            shippingAddress={selectedOrder.shippingAddress}
                            variant="mobile"
                        />
                    </div>
                </details>
            </div>

            {isWaiting && (
                <div className="fixed bottom-16 md:bottom-0 left-0 right-0 p-3 bg-white border-t border-slate-200 z-30 shadow-md">
                    {confirmReject ? (
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setConfirmReject(false)}
                                disabled={submittingAction !== null}
                                className="flex-1 min-h-[48px] rounded-xl text-xs font-bold cursor-pointer"
                            >
                                Batal
                            </Button>
                            <Button
                                type="button"
                                onClick={() => runStatusAction("DITOLAK")}
                                disabled={submittingAction !== null}
                                className="flex-1 min-h-[48px] bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer border-none"
                            >
                                {submittingAction === "DITOLAK" ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    "Ya, Tolak Pesanan"
                                )}
                            </Button>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setConfirmReject(true)}
                                disabled={submittingAction !== null}
                                className="min-h-[48px] px-5 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-xs font-bold border border-red-200 cursor-pointer"
                            >
                                Tolak
                            </Button>
                            <Button
                                type="button"
                                onClick={() => runStatusAction("DESAIN")}
                                disabled={submittingAction !== null}
                                className="flex-1 min-h-[48px] bg-[#D25026] hover:bg-[#B34320] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer border-none"
                            >
                                {submittingAction === "DESAIN" ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Send className="w-4 h-4" />
                                )}
                                <span>Serahkan ke Tim Desain</span>
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
