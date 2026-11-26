import { useState, useMemo, useEffect, useCallback } from "react";
import type { PaginationState, PaginationToken } from "~/types/pagination";

export function buildPaginationTokens(
    currentPage: number,
    totalPages: number,
): PaginationToken[] {
    if (totalPages <= 1) return totalPages === 1 ? [1] : [];

    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 4) {
        return [1, 2, 3, 4, 5, "ellipsis", totalPages];
    }

    if (currentPage >= totalPages - 3) {
        return [
            1,
            "ellipsis",
            totalPages - 4,
            totalPages - 3,
            totalPages - 2,
            totalPages - 1,
            totalPages,
        ];
    }

    return [
        1,
        "ellipsis",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "ellipsis",
        totalPages,
    ];
}

export function usePagination<T>(
    items: T[],
    pageSize = 10,
): PaginationState<T> {
    const [currentPage, setCurrentPage] = useState(1);

    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const safePage = Math.min(currentPage, totalPages);

    const paginatedItems = useMemo(() => {
        const startIndex = (safePage - 1) * pageSize;
        return items.slice(startIndex, startIndex + pageSize);
    }, [items, safePage, pageSize]);

    const startItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
    const endItem = Math.min(safePage * pageSize, totalItems);

    const pages = useMemo(
        () => buildPaginationTokens(safePage, totalPages),
        [safePage, totalPages],
    );

    const goToPage = useCallback(
        (page: number) => {
            const clamped = Math.min(Math.max(1, page), totalPages);
            setCurrentPage(clamped);
        },
        [totalPages],
    );

    const nextPage = useCallback(() => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    }, [totalPages]);

    const prevPage = useCallback(() => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    }, []);

    const resetPage = useCallback(() => {
        setCurrentPage(1);
    }, []);

    return {
        paginatedItems,
        currentPage: safePage,
        totalPages,
        pageSize,
        totalItems,
        startItem,
        endItem,
        pages,
        hasPrev: safePage > 1,
        hasNext: safePage < totalPages,
        goToPage,
        nextPage,
        prevPage,
        resetPage,
    };
}
