import { AlertCircle } from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { useTrackingPesanan } from "~/hooks";
import {
    CustomerAlternativeFabricBanner,
    CustomerDesignApprovalCard,
    CustomerOrderStepper,
    CustomerPlayerListSection,
    CustomerProductionNotesVideoSection,
    CustomerSupportBanner,
    CustomerTrackingSummaryGrid,
    TrackingGuideSection,
    TrackingHeroHeader,
} from "./components";

export function TrackingPesananDesktop() {
    const {
        orderId,
        setOrderId,
        order,
        loading,
        error,
        memberSearch,
        setMemberSearch,
        filteredPlayers,
        totalPlayers,
        feedbackInput,
        setFeedbackInput,
        showRevisiForm,
        setShowRevisiForm,
        submittingAction,
        toast,
        setToast,
        bahanList,
        isPrinting,
        handlePrintInvoice,
        handleApprove,
        handleUnapproveDesign,
        handleRevisi,
        handleSelectAlternative,
        handleSearch,
        getCurrentStageIndex,
        stages,
        getDisplayStatus,
    } = useTrackingPesanan();

    return (
        <div className="min-h-screen bg-[#0A0812] text-white font-sans pb-20">
            <TrackingHeroHeader
                orderId={orderId}
                onOrderIdChange={setOrderId}
                loading={loading}
                onSearch={handleSearch}
                variant="desktop"
            />

            <div className="w-full pt-8 pb-20 px-6 lg:px-10 relative z-20">
                {error && (
                    <div className="bg-rose-500/15 border border-rose-500/30 p-6 rounded-3xl flex items-center gap-4 text-rose-200 animate-in fade-in slide-in-from-top-4">
                        <AlertCircle size={24} className="text-rose-400 shrink-0" />
                        <p className="font-bold text-sm sm:text-base">{error}</p>
                    </div>
                )}

                {order && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
                        <CustomerAlternativeFabricBanner
                            order={order}
                            bahanList={bahanList}
                            onSelectAlternative={handleSelectAlternative}
                            variant="desktop"
                        />

                        <CustomerOrderStepper
                            order={order}
                            stages={stages}
                            currentStageIndex={getCurrentStageIndex()}
                            displayStatus={getDisplayStatus(order.status, order.isWorking)}
                            variant="desktop"
                        />

                        <CustomerDesignApprovalCard
                            mode="design"
                            variant="desktop"
                            fileUrl={order.mockupUrl}
                            status={order.designStatus}
                            feedback={order.designFeedback}
                            canUnapprove={
                                order.status === "DESAIN" || order.status === "LAYOUT"
                            }
                            submittingAction={submittingAction}
                            showRevisiForm={showRevisiForm}
                            onToggleRevisiForm={setShowRevisiForm}
                            feedbackInput={feedbackInput}
                            onFeedbackInputChange={setFeedbackInput}
                            onApprove={handleApprove}
                            onUnapprove={handleUnapproveDesign}
                            onSubmitRevisi={handleRevisi}
                        />

                        <CustomerDesignApprovalCard
                            mode="layout"
                            variant="desktop"
                            fileUrl={order.layoutUrl}
                            status={order.layoutStatus}
                            feedback={order.layoutFeedback}
                            interactive={false}
                        />

                        <CustomerTrackingSummaryGrid
                            order={order}
                            isPrinting={isPrinting}
                            onPrintInvoice={handlePrintInvoice}
                            variant="desktop"
                        />

                        <CustomerProductionNotesVideoSection
                            order={order}
                            variant="desktop"
                        />

                        <CustomerPlayerListSection
                            players={filteredPlayers}
                            totalPlayers={totalPlayers}
                            memberSearch={memberSearch}
                            onMemberSearchChange={setMemberSearch}
                            variant="desktop"
                        />

                        <CustomerSupportBanner orderId={order.orderId} variant="desktop" />
                    </div>
                )}

                {!order && !error && (
                    <TrackingGuideSection stages={stages} variant="desktop" />
                )}
            </div>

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
