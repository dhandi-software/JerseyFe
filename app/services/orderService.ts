import { client } from "~/api/client";

const mapOrder = (o: any) => {
    if (!o) return o;
    return {
        ...o,
        designStatus: o.designStatus === "PENDING" || !o.designStatus ? (o.mockupUrl ? "SENT" : "PENDING") : o.designStatus,
        layoutStatus: o.layoutStatus === "PENDING" || !o.layoutStatus ? (o.layoutUrl ? "SENT" : "PENDING") : o.layoutStatus
    };
};

export const orderService = {
    async createOrder(orderData: any) {
        const response = await client.post("/orders", orderData);
        return mapOrder(response.data);
    },

    async updateOrder(id: number, orderData: any) {
        const response = await client.put(`/orders/${id}`, orderData);
        return mapOrder(response.data);
    },

    async updatePaymentUrl(id: number, paymentUrl: string) {
        const response = await client.patch(`/orders/${id}/payment`, { paymentUrl });
        return response.data;
    },

    async updatePaymentDetails(id: number, data: { paymentUrl?: string; paymentType?: string; paidAmount?: number; remainingAmount?: number }) {
        const response = await client.patch(`/orders/${id}/payment`, data);
        return mapOrder(response.data);
    },

    async addPaymentInstallment(id: number, data: { amount: number; stage?: string; paymentMethod?: string; proofUrl?: string; notes?: string }) {
        const response = await client.post(`/orders/${id}/payments`, data);
        return response.data;
    },

    async getPaymentInstallments(id: number) {
        const response = await client.get(`/orders/${id}/payments`);
        return response.data;
    },

    async getOrders(params?: { search?: string; searchScope?: string; status?: string; storageLocationId?: number | string | null }) {
        const response = await client.get("/orders", { params });
        return (response.data || []).map(mapOrder);
    },
    
    async updateOrderStatus(
        id: number,
        status: string,
        designerId?: number,
        isWorking?: boolean,
        paymentConfirmation?: { paymentType?: string; paidAmount?: number; remainingAmount?: number }
    ) {
        const payload: any = { status };
        if (designerId) payload.designerId = designerId;
        if (isWorking !== undefined) payload.isWorking = isWorking;
        if (paymentConfirmation) {
            if (paymentConfirmation.paymentType !== undefined) payload.paymentType = paymentConfirmation.paymentType;
            if (paymentConfirmation.paidAmount !== undefined) payload.paidAmount = paymentConfirmation.paidAmount;
            if (paymentConfirmation.remainingAmount !== undefined) payload.remainingAmount = paymentConfirmation.remainingAmount;
        }
        const response = await client.patch(`/orders/${id}/status`, payload);
        return mapOrder(response.data);
    },

    async getCustomerOrders(customerId: number) {
        const response = await client.get(`/orders/customer/${customerId}`);
        return (response.data || []).map(mapOrder);
    },

    async getDesignerOrders(designerId: number) {
        const response = await client.get(`/orders/designer/${designerId}`);
        return (response.data || []).map(mapOrder);
    },

    async trackOrder(orderId: string) {
        const response = await client.get(`/orders/track/${orderId}`);
        return mapOrder(response.data);
    },

    async uploadMockup(id: number, file: File) {
        const formData = new FormData();
        formData.append("mockup", file);
        const response = await client.post(`/orders/${id}/mockup`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return mapOrder(response.data);
    },

    async approveDesign(id: number) {
        const response = await client.patch(`/orders/${id}/approve-design`);
        return mapOrder(response.data);
    },

    async unapproveDesign(id: number) {
        const response = await client.patch(`/orders/${id}/unapprove-design`);
        return mapOrder(response.data);
    },

    async revisiDesign(id: number, feedback: string) {
        const response = await client.patch(`/orders/${id}/revisi-design`, { feedback });
        return mapOrder(response.data);
    },

    async cancelMockup(id: number) {
        const response = await client.patch(`/orders/${id}/cancel-mockup`);
        return mapOrder(response.data);
    },

    async recommendAlternatives(id: number, recommendedBahanIds: number[]) {
        const response = await client.patch(`/orders/${id}/recommend-alternatives`, { recommendedBahanIds });
        return mapOrder(response.data);
    },

    async selectAlternative(id: number, selectedBahanId: number) {
        const response = await client.patch(`/orders/${id}/select-alternative`, { selectedBahanId });
        return mapOrder(response.data);
    },

    async uploadLayout(id: number, file: File) {
        const formData = new FormData();
        formData.append("layout", file);
        const response = await client.post(`/orders/${id}/layout`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return mapOrder(response.data);
    },

    async uploadPrint(id: number, file: File) {
        const formData = new FormData();
        formData.append("print", file);
        const response = await client.post(`/orders/${id}/print`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return mapOrder(response.data);
    },

    async uploadFinishing(id: number, file: File) {
        const formData = new FormData();
        formData.append("finishing", file);
        const response = await client.post(`/orders/${id}/finishing`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return mapOrder(response.data);
    },

    async approveLayout(id: number) {
        const response = await client.patch(`/orders/${id}/approve-layout`);
        return mapOrder(response.data);
    },

    async unapproveLayout(id: number) {
        const response = await client.patch(`/orders/${id}/unapprove-layout`);
        return mapOrder(response.data);
    },

    async revisiLayout(id: number, feedback: string) {
        const response = await client.patch(`/orders/${id}/revisi-layout`, { feedback });
        return mapOrder(response.data);
    },

    async cancelLayout(id: number) {
        const response = await client.patch(`/orders/${id}/cancel-layout`);
        return mapOrder(response.data);
    },

    async reportDamage(orderId: number, data: { productId: number, pcs: number, keterangan?: string, actor?: string }) {
        const response = await client.post(`/orders/${orderId}/damage`, data);
        return mapOrder(response.data);
    },

    async getDamageHistory(orderId: number) {
        const response = await client.get(`/orders/${orderId}/damage-history`);
        return response.data;
    },

    async updateDamageReport(historyId: number, data: { pcs: number, keterangan?: string, actor?: string }) {
        const response = await client.put(`/orders/damage/${historyId}`, data);
        return response.data;
    },

    async updateMemberItemStatus(detailId: number, data: { statusBaju?: boolean; statusCelana?: boolean }) {
        const response = await client.patch(`/orders/detail/${detailId}/status`, data);
        return response.data;
    },

    async updateOrderMember(detailId: number, data: { playerName?: string; playerNumber?: string; playerSize?: string; statusBaju?: boolean; statusCelana?: boolean }) {
        const response = await client.patch(`/orders/detail/${detailId}`, data);
        return response.data;
    },

    async addOrderMember(orderId: number, data: { playerName: string; playerNumber?: string; playerSize: string; statusBaju?: boolean; statusCelana?: boolean }) {
        const response = await client.post(`/orders/${orderId}/detail`, data);
        return response.data;
    },

    async deleteOrderMember(detailId: number) {
        const response = await client.delete(`/orders/detail/${detailId}`);
        return response.data;
    },

    async updateOrderNotesAndVideo(id: number, data: { videoUrl?: string; adminNote?: string; designNote?: string }) {
        const response = await client.patch(`/orders/${id}/notes-video`, data);
        return mapOrder(response.data);
    },

    async assignStorageLocation(id: number | string, storageLocationId: number | null) {
        const response = await client.patch(`/orders/${id}/storage-location`, { storageLocationId });
        return mapOrder(response.data);
    },

    async suggestCustomers(query: string) {
        const response = await client.get("/orders/customers/suggest", { params: { q: query } });
        return response.data;
    },

    async getCustomerHistory(params: { phone?: string; name?: string; customerId?: number }) {
        const response = await client.get("/orders/customers/history", { params });
        return response.data;
    }
};

