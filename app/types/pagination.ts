export type PaginationToken = number | "ellipsis";

export interface PaginationState<T> {
    paginatedItems: T[];
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalItems: number;
    startItem: number;
    endItem: number;
    pages: PaginationToken[];
    hasPrev: boolean;
    hasNext: boolean;
    goToPage: (page: number) => void;
    nextPage: () => void;
    prevPage: () => void;
    resetPage: () => void;
}
