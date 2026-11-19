import type { OrderMember, BahanItem } from "~/types/monitoringPesanan";
import type { OrderPayment } from "~/types/payment";

export interface DesainPlayerInfo {
    name: string;
    number: string | number;
    size: string;
}

export interface DesainOrderItem {
    id: string;
    rawId: number;
    customer: string;
    customerId?: number;
    customerPhone?: string | null;
    designer: string;
    product: string;
    productId: number | null;
    qty: number;
    status: string;
    queueNumber?: string | number;
    isWorking?: boolean;
    date: string;
    dateTime: string;
    createdAt?: string;
    playerInfo: DesainPlayerInfo[];
    details: OrderMember[];
    designNote?: string;
    adminNote?: string;
    designUrl?: string;
    videoUrl?: string;
    mockupUrl?: string | null;
    designStatus?: string;
    designFeedback?: string | null;
    layoutUrl?: string | null;
    layoutStatus?: string;
    layoutFeedback?: string | null;
    printUrl?: string;
    finishingUrl?: string;
    paymentType?: "FULL" | "DP" | string;
    paidAmount?: number;
    remainingAmount?: number;
    totalAmount: number;
    subtotalAmount?: number;
    discount?: number;
    materialId?: number | null;
    materialName?: string | null;
    materialPrice?: number | null;
    shippingMethod?: string;
    shippingAddress?: string;
    payments?: OrderPayment[];
}

export type DesainFilterTab = "ALL" | "WAITING" | "PROCESSING" | "COMPLETED";

export type DesainSortOption =
    | "queue"
    | "newest"
    | "oldest"
    | "name-asc"
    | "name-desc"
    | "qty-highest"
    | "qty-lowest";

export interface DesainConfirmModalState {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
}

export interface DesainToastState {
    title: string;
    variant: "success" | "destructive";
}

export interface DesainDetailHeaderProps {
    order: DesainOrderItem;
    onBack: () => void;
    isPrinting: boolean;
    onPrintInvoice: () => Promise<void>;
    getStatusStyle: (status: string) => string;
    variant?: "desktop" | "mobile";
}

export interface DesainMockupLayoutWorkspaceProps {
    order: DesainOrderItem;
    uploading: boolean;
    isDragging: boolean;
    setIsDragging: (dragging: boolean) => void;
    onUploadMockup: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    onCancelMockup: () => Promise<void>;
    onUploadLayout: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    onCancelLayout: () => Promise<void>;
}

export interface DesainReferenceNotesSectionProps {
    order: DesainOrderItem;
    onUpdateNotesAndVideo: (
        orderId: number,
        payload: { videoUrl?: string; adminNote?: string; designNote?: string }
    ) => Promise<boolean>;
    variant?: "desktop" | "mobile";
}

export interface DesainConfirmModalProps {
    modal: DesainConfirmModalState;
    onClose: () => void;
}

export interface DesainWindowDropOverlayProps {
    visible: boolean;
    targetLabel: string;
}

export interface UseDesainDetailOptions {
    order: DesainOrderItem | null;
    onOrderUpdate?: (order: DesainOrderItem) => void;
    onOrderMutate?: (mutator: (prev: DesainOrderItem) => DesainOrderItem) => void;
    onToast?: (toast: DesainToastState | null) => void;
    onRequestStatusChange?: (id: number, newStatus: string, isWorking?: boolean) => void;
}

export interface UseDesainDetailReturn {
    uploading: boolean;
    isPrinting: boolean;
    toast: DesainToastState | null;
    setToast: React.Dispatch<React.SetStateAction<DesainToastState | null>>;
    isDragging: boolean;
    setIsDragging: React.Dispatch<React.SetStateAction<boolean>>;
    windowDragging: boolean;
    confirmModal: DesainConfirmModalState;
    setConfirmModal: React.Dispatch<React.SetStateAction<DesainConfirmModalState>>;
    canUpload: boolean;
    canUploadLayout: boolean;
    requestConfirmation: (title: string, message: string, onConfirm: () => void) => void;
    handlePrintInvoice: () => Promise<void>;
    handleUpdateStatus: (id: number, newStatus: string, isWorking?: boolean) => void;
    handleCancelMockup: () => Promise<void>;
    handleUploadMockup: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    handleCancelLayout: () => Promise<void>;
    handleUploadLayout: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    handleToggleMemberStatus: (
        orderId: number,
        detailId: number,
        field: "statusBaju" | "statusCelana"
    ) => Promise<void>;
    handleUpdateNotesAndVideo: (
        orderId: number,
        payload: { videoUrl?: string; adminNote?: string; designNote?: string }
    ) => Promise<boolean>;
    handleAddMember: (
        orderId: number,
        memberData: {
            playerName: string;
            playerNumber?: string;
            playerSize: string;
            statusBaju?: boolean;
            statusCelana?: boolean;
        }
    ) => Promise<boolean>;
    handleEditMember: (
        orderId: number,
        detailId: number,
        memberData: {
            playerName?: string;
            playerNumber?: string;
            playerSize?: string;
            statusBaju?: boolean;
            statusCelana?: boolean;
        }
    ) => Promise<boolean>;
    handleDeleteMember: (orderId: number, detailId: number) => Promise<boolean>;
    getStatusStyle: (status: string) => string;
}

export interface UseDashboardDesainReturn {
    user: any;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    orders: DesainOrderItem[];
    bahanList: BahanItem[];
    loading: boolean;
    selectedOrder: DesainOrderItem | null;
    setSelectedOrder: React.Dispatch<React.SetStateAction<DesainOrderItem | null>>;
    filterTab: DesainFilterTab;
    setFilterTab: React.Dispatch<React.SetStateAction<DesainFilterTab>>;
    searchInput: string;
    setSearchInput: React.Dispatch<React.SetStateAction<string>>;
    searchQuery: string;
    setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
    debouncedSearchQuery: string;
    sortBy: DesainSortOption;
    setSortBy: React.Dispatch<React.SetStateAction<DesainSortOption>>;
    showSortDropdown: boolean;
    setShowSortDropdown: React.Dispatch<React.SetStateAction<boolean>>;
    sortDropdownRef: React.RefObject<HTMLDivElement | null>;
    expandedOrderRowId: number | null;
    setExpandedOrderRowId: React.Dispatch<React.SetStateAction<number | null>>;
    subSearchQueries: Record<number, string>;
    debouncedSubSearchQueries: Record<number, string>;
    setSubSearch: (orderId: number, query: string) => void;
    uploading: boolean;
    isPrinting: boolean;
    toast: DesainToastState | null;
    setToast: React.Dispatch<React.SetStateAction<DesainToastState | null>>;
    isDragging: boolean;
    setIsDragging: React.Dispatch<React.SetStateAction<boolean>>;
    windowDragging: boolean;
    confirmModal: DesainConfirmModalState;
    setConfirmModal: React.Dispatch<React.SetStateAction<DesainConfirmModalState>>;
    filteredOrders: DesainOrderItem[];
    sortedOrders: DesainOrderItem[];
    canUpload: boolean;
    canUploadLayout: boolean;
    handlePrintInvoice: () => Promise<void>;
    handleUpdateStatus: (id: number, newStatus: string, isWorking?: boolean) => void;
    handleCancelMockup: () => Promise<void>;
    handleUploadMockup: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    handleCancelLayout: () => Promise<void>;
    handleUploadLayout: (fileOrEvent: File | React.ChangeEvent<HTMLInputElement>) => Promise<void>;
    handleToggleMemberStatus: (
        orderId: number,
        detailId: number,
        field: "statusBaju" | "statusCelana"
    ) => Promise<void>;
    handleUpdateNotesAndVideo: (
        orderId: number,
        payload: { videoUrl?: string; adminNote?: string; designNote?: string }
    ) => Promise<boolean>;
    handleAddMember: (
        orderId: number,
        memberData: {
            playerName: string;
            playerNumber?: string;
            playerSize: string;
            statusBaju?: boolean;
            statusCelana?: boolean;
        }
    ) => Promise<boolean>;
    handleEditMember: (
        orderId: number,
        detailId: number,
        memberData: {
            playerName?: string;
            playerNumber?: string;
            playerSize?: string;
            statusBaju?: boolean;
            statusCelana?: boolean;
        }
    ) => Promise<boolean>;
    handleDeleteMember: (orderId: number, detailId: number) => Promise<boolean>;
    requestConfirmation: (title: string, message: string, onConfirm: () => void) => void;
    getStatusStyle: (status: string) => string;
}
