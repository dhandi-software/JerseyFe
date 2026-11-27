import { useNavigate } from "react-router";
import {
    ChevronLeft,
    User,
    ShoppingCart,
    CheckCircle2
} from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { useAuth } from "~/context/AuthContext";
import { cn } from "~/lib/utils";
import { useBuatPesanan } from "~/hooks/useBuatPesanan";
import {
    CustomerDataSection,
    MaterialStockAlert,
    PlayerTableMobile,
    DesignAndShippingSectionMobile,
    NavigationFooterMobile,
    MaterialImagePreviewModal,
    Step1ConfirmDialog
} from "../components";

export function BuatPesananMobile({ title }: { title: string }) {
    const navigate = useNavigate();
    const { user } = useAuth();
    const buatPesanan = useBuatPesanan();

    const {
        step,
        setStep,
        handleNextStep,
        isConfirmStepOpen,
        setIsConfirmStepOpen,
        confirmNextStep,
        previewMaterialImage,
        setPreviewMaterialImage,
        customerName,
        setCustomerName,
        customerPhone,
        setCustomerPhone,
        customDetails,
        handleSelectBahan,
        handleMaterialCreated,
        handleDetailChange,
        handleAddMember,
        handleRemoveMember,
        activeProduct,
        availableKg,
        allBahan,
        totalRequiredKg,
        isOverLimit,
        isCustomMaterial,
        customMaterialName,
        setCustomMaterialName,
        materialPriceInput,
        setMaterialPriceInput,
        discountInput,
        setDiscountInput,
        selectedBahanId,
        subtotalCalculated,
        totalCalculated,
        paymentType,
        setPaymentType,
        dpAmountInput,
        setDpAmountInput,
        effectivePaidAmount,
        effectiveRemainingAmount,
        designNote,
        setDesignNote,
        designReferenceFile,
        setDesignReferenceFile,
        pdfFile,
        setPdfFile,
        handlePdfImport,
        shippingMethod,
        setShippingMethod,
        shippingAddress,
        setShippingAddress,
        isUploading,
        uploadProgress,
        toast,
        setToast,
        showValidation,
        isPasteDialogOpen,
        setIsPasteDialogOpen,
        pasteText,
        setPasteText,
        handlePasteSubmit,
        handleTextareaKeyDown,
        handleTextareaPaste,
        textareaRef,
        isResetDialogOpen,
        setIsResetDialogOpen,
        playerCountInput,
        setPlayerCountInput,
        generateTable,
        resetTable,
        handleSubmit
    } = buatPesanan;

    return (
        <div className="min-h-full bg-[#FAFAFA] flex flex-col pb-36 md:pb-8">
            <div className="px-4 py-3.5 bg-white border-b border-slate-200/80 shrink-0">
                <div className="flex items-center justify-between">
                    {[
                        { id: 1, label: "Data & Pemain" },
                        { id: 2, label: "Desain & Bayar" }
                    ].map((s) => (
                        <div key={s.id} className="flex flex-col items-center gap-1.5 flex-1 relative">
                            {s.id !== 1 && (
                                <div className={cn("absolute left-0 right-1/2 top-4 h-0.5 -translate-x-1/2 w-full", step >= s.id ? "bg-[#D25026]" : "bg-slate-200")} />
                            )}
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-colors",
                                step === s.id ? "bg-slate-950 text-white" :
                                    step > s.id ? "bg-[#D25026] text-white" : "bg-slate-100 text-slate-400"
                            )}>
                                {step > s.id ? <CheckCircle2 className="w-4 h-4" /> : s.id}
                            </div>
                            <span className={cn("text-xs font-bold", step === s.id ? "text-slate-900" : "text-slate-400")}>
                                {s.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {activeProduct && (
                <div className="bg-[#FFF0EB] px-5 py-2.5 border-b border-[#FFD9CD] flex items-center justify-between text-[10px] font-black uppercase tracking-wider italic text-[#D25026] shrink-0 gap-3">
                    <div className="flex items-center gap-2">
                        {activeProduct.image && (
                            <button
                                type="button"
                                onClick={() =>
                                    setPreviewMaterialImage({
                                        imageUrl: activeProduct.image || "",
                                        title: activeProduct.title,
                                        status: activeProduct.status,
                                    })
                                }
                                className="w-9 h-9 rounded-lg overflow-hidden border border-[#FFD9CD] bg-white shrink-0 cursor-pointer"
                                title="Ketuk untuk lihat foto penuh"
                            >
                                <img
                                    src={activeProduct.image}
                                    alt={activeProduct.title}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        )}
                        <span>Bahan Baku:</span>
                    </div>
                    <span>{isCustomMaterial ? (customMaterialName || "Bahan Kustom Baru") : activeProduct.title}</span>
                </div>
            )}

            {/* Main Content Area Mobile */}
            <div className="flex-1 overflow-y-auto px-5 py-8 space-y-8">
                {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <CustomerDataSection
                            customerName={customerName}
                            onCustomerNameChange={setCustomerName}
                            customerPhone={customerPhone}
                            onCustomerPhoneChange={setCustomerPhone}
                            allBahan={allBahan}
                            selectedBahanId={selectedBahanId}
                            activeProduct={activeProduct}
                            onPreviewImage={setPreviewMaterialImage}
                            onSelectBahan={handleSelectBahan}
                            onMaterialCreated={handleMaterialCreated}
                            onToast={(msg, variant) => setToast({ show: true, message: msg, variant })}
                            isCustomMaterial={isCustomMaterial}
                            customMaterialName={customMaterialName}
                            onCustomMaterialNameChange={setCustomMaterialName}
                            materialPrice={materialPriceInput}
                            onMaterialPriceChange={setMaterialPriceInput}
                            discount={discountInput}
                            onDiscountChange={setDiscountInput}
                            subtotal={subtotalCalculated}
                            total={totalCalculated}
                            showValidation={showValidation}
                            variant="mobile"
                        />

                        <MaterialStockAlert
                            activeProduct={activeProduct}
                            isOverLimit={isOverLimit}
                            totalRequiredKg={totalRequiredKg}
                            availableKg={availableKg}
                            playerCount={customDetails.length}
                            variant="mobile"
                        />

                        <PlayerTableMobile
                            customDetails={customDetails}
                            onDetailChange={handleDetailChange}
                            onRemoveMember={handleRemoveMember}
                            onAddMember={() => handleAddMember(activeProduct?.id || 101)}
                            showValidation={showValidation}
                            activeProduct={activeProduct}
                            playerCountInput={playerCountInput}
                            onPlayerCountChange={setPlayerCountInput}
                            onGenerateTable={generateTable}
                            isResetDialogOpen={isResetDialogOpen}
                            onResetDialogOpenChange={setIsResetDialogOpen}
                            onResetConfirm={resetTable}
                            isPasteDialogOpen={isPasteDialogOpen}
                            onPasteDialogOpenChange={setIsPasteDialogOpen}
                            pasteText={pasteText}
                            onPasteTextChange={setPasteText}
                            onPasteKeyDown={handleTextareaKeyDown}
                            onPasteRaw={handleTextareaPaste}
                            onPasteSubmit={handlePasteSubmit}
                            textareaRef={textareaRef}
                            pdfFile={pdfFile}
                            onPdfFileChange={handlePdfImport}
                            onRemovePdf={() => setPdfFile(null)}
                        />
                    </div>
                )}

                {step === 2 && (
                    <DesignAndShippingSectionMobile
                        designNote={designNote}
                        onDesignNoteChange={setDesignNote}
                        designReferenceFile={designReferenceFile}
                        onDesignReferenceFileChange={setDesignReferenceFile}
                        shippingMethod={shippingMethod}
                        onShippingMethodChange={setShippingMethod}
                        shippingAddress={shippingAddress}
                        onShippingAddressChange={setShippingAddress}
                        showValidation={showValidation}
                        paymentType={paymentType}
                        onPaymentTypeChange={setPaymentType}
                        dpAmountInput={dpAmountInput}
                        onDpAmountInputChange={setDpAmountInput}
                        totalCalculated={totalCalculated}
                        effectivePaidAmount={effectivePaidAmount}
                        effectiveRemainingAmount={effectiveRemainingAmount}
                        onToast={(msg, variant) => setToast({ show: true, message: msg, variant })}
                    />
                )}
            </div>

            {/* Bottom Sticky Action Footer */}
            <NavigationFooterMobile
                step={step}
                paymentType={paymentType}
                effectiveRemainingAmount={effectiveRemainingAmount}
                effectivePaidAmount={effectivePaidAmount}
                totalCalculated={totalCalculated}
                isUploading={isUploading}
                uploadProgress={uploadProgress}
                onBack={() => step === 1 ? navigate(-1) : setStep(s => s - 1)}
                onNext={() => step === 2 ? handleSubmit() : handleNextStep()}
            />

            <Step1ConfirmDialog
                isOpen={isConfirmStepOpen}
                onOpenChange={setIsConfirmStepOpen}
                onConfirm={confirmNextStep}
                customerName={customerName}
                activeProduct={activeProduct}
                isCustomMaterial={isCustomMaterial}
                customMaterialName={customMaterialName}
                materialPrice={materialPriceInput}
                totalCalculated={totalCalculated}
                customDetails={customDetails}
                pdfFile={pdfFile}
                onPreviewImage={setPreviewMaterialImage}
            />

            <MaterialImagePreviewModal
                preview={previewMaterialImage}
                onClose={() => setPreviewMaterialImage(null)}
            />

            {toast.show && (
                <Toast
                    title={toast.message}
                    variant={toast.variant}
                    onClose={() => setToast(prev => ({ ...prev, show: false }))}
                />
            )}
        </div>
    );
}
