import { client } from "./client";
import { generateBahanUuid } from "~/lib/utils";

// Base response wrapper type
interface ApiResponse<T> {
    code: number;
    status: string;
    message: string;
    data: T;
}

export interface CountResponse {
    object: string;
    type: string;
    count: number;
}

export const adminApi = {
    /**
     * Get count of users by role
     * GET /admin/users/count?role=admin|writer|editor
     */
    getUserCountByRole: async (role?: string): Promise<ApiResponse<CountResponse>> => {
        const params = role ? { role } : {};
        const response = await client.get<ApiResponse<CountResponse>>("/admin/users/count", { params });
        return response.data;
    },

    /**
     * Get users by role
     * GET /admin/users-role?role=...
     */
    getUsersByRole: async (role: string): Promise<ApiResponse<any[]>> => {
        const response = await client.get<ApiResponse<any[]>>(`/admin/users-role?role=${role}`);
        return response.data;
    },

    /**
     * Get monitoring data
     * GET /admin/monitoring
     */
    getMonitoringData: async (): Promise<ApiResponse<any[]>> => {
        const response = await client.get<ApiResponse<any[]>>("/admin/monitoring");
        return response.data;
    },

    /**
     * Update user
     * PUT /admin/users/:id
     */
    updateUser: async (id: string | number, data: any): Promise<ApiResponse<any>> => {
        const response = await client.put<ApiResponse<any>>(`/admin/users/${id}`, data);
        return response.data;
    },

    /**
     * Delete user
     * DELETE /admin/users/:id
     */
    deleteUser: async (id: string | number, force: boolean = false): Promise<ApiResponse<any>> => {
        const url = force ? `/admin/users/${id}?force=true` : `/admin/users/${id}`;
        const response = await client.delete<ApiResponse<any>>(url);
        return response.data;
    },

    /**
     * Delete users in batch
     * POST /admin/users/batch-delete
     */
    deleteUsersBatch: async (ids: number[]): Promise<ApiResponse<any>> => {
        const response = await client.post<ApiResponse<any>>("/admin/users/batch-delete", { ids });
        return response.data;
    },

    /**
     * Get user by ID
     * GET /admin/users/:id
     */
    getUserById: async (id: string | number): Promise<ApiResponse<any>> => {
        const response = await client.get<ApiResponse<any>>(`/admin/users/${id}`);
        return response.data;
    },

    /**
     * Get dashboard stats
     * GET /admin/dashboard-stats
     */
    getDashboardStats: async (params?: { year?: number; month?: number }): Promise<ApiResponse<any>> => {
        const response = await client.get<ApiResponse<any>>("/admin/dashboard-stats", { params });
        return response.data;
    },

    /**
     * Get omset report (Financial & Asset)
     * GET /admin/omset-report
     */
    getOmsetReport: async (params?: {
        periodType?: string;
        date?: string;
        year?: number;
        month?: number;
        startDate?: string;
        endDate?: string;
    }): Promise<ApiResponse<any>> => {
        const response = await client.get<ApiResponse<any>>("/admin/omset-report", { params });
        return response.data;
    },

    getFinanceOverview: async (params?: {
        periodType?: string;
        date?: string;
        year?: number;
        month?: number;
        startDate?: string;
        endDate?: string;
        type?: string;
        source?: string;
        search?: string;
    }): Promise<ApiResponse<any>> => {
        const response = await client.get<ApiResponse<any>>("/admin/finance/overview", { params });
        return response.data;
    },

    exportFinancePdf: async (params?: {
        periodType?: string;
        date?: string;
        year?: number;
        month?: number;
        startDate?: string;
        endDate?: string;
        type?: string;
        source?: string;
        search?: string;
    }): Promise<{ blob: Blob; filename: string }> => {
        const response = await client.get("/admin/finance/export-pdf", {
            params,
            responseType: "blob",
        });
        const disposition = String(response.headers?.["content-disposition"] || "");
        const match = /filename="?([^";]+)"?/i.exec(disposition);
        const filename = match?.[1] || "Laporan_Keuangan_FCSV.pdf";
        return { blob: response.data as Blob, filename };
    },

    /**
     * Get list of designers
     * GET /admin/designers
     */
    getDesigners: async (): Promise<ApiResponse<any[]>> => {
        const response = await client.get<ApiResponse<any[]>>("/admin/designers");
        return response.data;
    },

    /**
     * Bahan Baju endpoints
     */
    getBahanBaju: async (): Promise<ApiResponse<any[]>> => {
        const response = await client.get<ApiResponse<any[]>>("/bahan-baju");
        if (response.data && Array.isArray(response.data.data)) {
            response.data.data = response.data.data.map((item: any) => ({
                ...item,
                uuid: generateBahanUuid(item.id, item.uuid),
            }));
        }
        return response.data;
    },
    getBahanBajuHistory: async (): Promise<ApiResponse<any[]>> => {
        const response = await client.get<ApiResponse<any[]>>("/bahan-baju/history");
        return response.data;
    },
    createBahanBaju: async (data: FormData): Promise<ApiResponse<any>> => {
        const response = await client.post<ApiResponse<any>>("/bahan-baju", data);
        return response.data;
    },
    updateBahanBaju: async (id: number | string, data: FormData): Promise<ApiResponse<any>> => {
        const response = await client.put<ApiResponse<any>>(`/bahan-baju/${id}`, data);
        return response.data;
    },
    deleteBahanBaju: async (id: number | string, actor?: string): Promise<ApiResponse<any>> => {
        const url = actor ? `/bahan-baju/${id}?actor=${encodeURIComponent(actor)}` : `/bahan-baju/${id}`;
        const response = await client.delete<ApiResponse<any>>(url);
        return response.data;
    }
};
