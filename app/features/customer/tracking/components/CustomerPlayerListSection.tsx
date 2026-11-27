import { useState, useMemo, useEffect } from "react";
import { Search, User, X, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "~/lib/utils";
import { parsePlayerSizeAndSleeve } from "~/lib/sizeUtils";
import { usePagination } from "~/hooks/usePagination";
import type { CustomerPlayerListSectionProps } from "~/types";

type MemberStatusFilter = "all" | "baju-ready" | "baju-pending" | "celana-ready" | "celana-pending";
type MemberSortKey = "number" | "name" | "size";

function getInitials(name?: string): string {
    const cleaned = (name || "").trim();
    if (!cleaned) return "?";
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

const MOBILE_PAGE_SIZE = 10;

export function CustomerPlayerListSection({
    players,
    totalPlayers,
    memberSearch,
    onMemberSearchChange,
    variant = "desktop",
}: CustomerPlayerListSectionProps) {
    const isMobile = variant === "mobile";
    const [statusFilter, setStatusFilter] = useState<MemberStatusFilter>("all");
    const [sortBy, setSortBy] = useState<MemberSortKey>("number");

    const processedMobilePlayers = useMemo(() => {
        if (!isMobile) return players;

        const filtered = players.filter((p) => {
            if (statusFilter === "baju-ready") return Boolean(p.statusBaju);
            if (statusFilter === "baju-pending") return !p.statusBaju;
            if (statusFilter === "celana-ready") return Boolean(p.statusCelana);
            if (statusFilter === "celana-pending") return !p.statusCelana;
            return true;
        });

        return [...filtered].sort((a, b) => {
            if (sortBy === "name") {
                return (a.playerName || "").localeCompare(b.playerName || "", "id");
            }
            if (sortBy === "size") {
                return (a.playerSize || "").localeCompare(b.playerSize || "", "id");
            }
            const numA = parseInt(String(a.playerNumber || ""), 10);
            const numB = parseInt(String(b.playerNumber || ""), 10);
            if (!Number.isNaN(numA) && !Number.isNaN(numB)) return numA - numB;
            return String(a.playerNumber || "").localeCompare(String(b.playerNumber || ""), "id");
        });
    }, [isMobile, players, statusFilter, sortBy]);

    const pagination = usePagination(processedMobilePlayers, MOBILE_PAGE_SIZE);

    useEffect(() => {
        pagination.resetPage();
    }, [memberSearch, statusFilter, sortBy]);

    if (isMobile) {
        return (
            <div className="bg-[#14141B] p-4 rounded-2xl border border-white/10 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <h3 className="text-base font-bold text-white">Daftar Anggota</h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                            Pantau ukuran dan status pengerjaan tiap anggota.
                        </p>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-md bg-white/10 text-slate-200 text-xs font-bold">
                        {processedMobilePlayers.length} / {totalPlayers}
                    </span>
                </div>

                <div className="space-y-2.5">
                    <div className="relative w-full">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={memberSearch}
                            onChange={(e) => onMemberSearchChange(e.target.value)}
                            placeholder="Cari nama atau nomor punggung..."
                            aria-label="Cari anggota tim"
                            className="w-full min-h-[44px] pl-10 pr-10 py-2 bg-[#0B0B0F] border border-white/15 rounded-xl text-sm font-medium text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:border-[#B4F000] transition-colors"
                        />
                        {memberSearch && (
                            <button
                                type="button"
                                onClick={() => onMemberSearchChange("")}
                                aria-label="Hapus pencarian anggota"
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <div className="relative min-w-0">
                            <SlidersHorizontal
                                aria-hidden="true"
                                className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                            />
                            <select
                                aria-label="Filter status anggota"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value as MemberStatusFilter)}
                                className="w-full min-h-[42px] appearance-none pl-8 pr-3 bg-[#0B0B0F] border border-white/15 rounded-xl text-xs font-semibold text-white cursor-pointer focus:outline-none focus:border-[#B4F000]"
                            >
                                <option value="all" className="bg-[#14141B] text-white">Filter: Semua</option>
                                <option value="baju-ready" className="bg-[#14141B] text-white">Baju: Sudah</option>
                                <option value="baju-pending" className="bg-[#14141B] text-white">Baju: Belum</option>
                                <option value="celana-ready" className="bg-[#14141B] text-white">Celana: Sudah</option>
                                <option value="celana-pending" className="bg-[#14141B] text-white">Celana: Belum</option>
                            </select>
                        </div>

                        <div className="relative min-w-0">
                            <ArrowUpDown
                                aria-hidden="true"
                                className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                            />
                            <select
                                aria-label="Urutkan anggota"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as MemberSortKey)}
                                className="w-full min-h-[42px] appearance-none pl-8 pr-3 bg-[#0B0B0F] border border-white/15 rounded-xl text-xs font-semibold text-white cursor-pointer focus:outline-none focus:border-[#B4F000]"
                            >
                                <option value="number" className="bg-[#14141B] text-white">Urut: Nomor</option>
                                <option value="name" className="bg-[#14141B] text-white">Urut: Nama A-Z</option>
                                <option value="size" className="bg-[#14141B] text-white">Urut: Ukuran</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    {pagination.paginatedItems.length > 0 ? (
                        pagination.paginatedItems.map((p, idx) => {
                            const { sizeOnly, sleeve } = parsePlayerSizeAndSleeve(p.playerSize);
                            return (
                                <article
                                    key={p.id || `${pagination.currentPage}-${idx}`}
                                    className="rounded-xl bg-[#0B0B0F] border border-white/10 overflow-hidden"
                                >
                                    <div className="p-3.5 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold flex items-center justify-center shrink-0">
                                            {getInitials(p.playerName)}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-bold text-white truncate">
                                                {p.playerName || "Tanpa Nama"}
                                            </p>
                                            <p className="text-xs text-slate-400 truncate mt-0.5">
                                                No. {p.playerNumber || "-"} · {sleeve}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 border-t border-white/10">
                                        <div className="p-3 border-r border-b border-white/10">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Nomor Punggung
                                            </p>
                                            <p className="text-sm font-bold text-white font-mono mt-1">
                                                {p.playerNumber || "-"}
                                            </p>
                                        </div>
                                        <div className="p-3 border-b border-white/10">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Ukuran Baju
                                            </p>
                                            <p className="text-sm font-bold text-white mt-1">
                                                {sizeOnly}
                                            </p>
                                        </div>
                                        <div className="p-3 border-r border-white/10">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                                Status Baju
                                            </p>
                                            <span
                                                className={cn(
                                                    "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border",
                                                    p.statusBaju
                                                        ? "bg-[#B4F000]/15 text-[#B4F000] border-[#B4F000]/30"
                                                        : "bg-white/5 text-slate-300 border-white/15"
                                                )}
                                            >
                                                {p.statusBaju ? "Sudah" : "Belum"}
                                            </span>
                                        </div>
                                        <div className="p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                                Status Celana
                                            </p>
                                            <span
                                                className={cn(
                                                    "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border",
                                                    p.statusCelana
                                                        ? "bg-[#B4F000]/15 text-[#B4F000] border-[#B4F000]/30"
                                                        : "bg-white/5 text-slate-300 border-white/15"
                                                )}
                                            >
                                                {p.statusCelana ? "Sudah" : "Belum"}
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            );
                        })
                    ) : (
                        <p className="py-8 px-4 text-center text-xs font-medium text-slate-400">
                            Tidak ada anggota yang sesuai pencarian atau filter.
                        </p>
                    )}
                </div>

                {pagination.totalPages > 1 && (
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                        <button
                            type="button"
                            onClick={pagination.prevPage}
                            disabled={!pagination.hasPrev}
                            className="min-h-[44px] px-3.5 rounded-xl bg-[#0B0B0F] border border-white/15 text-xs font-bold text-white inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer active:bg-white/10"
                        >
                            <ChevronLeft size={15} />
                            <span>Prev</span>
                        </button>

                        <span className="text-xs font-bold text-slate-300 font-mono">
                            {pagination.currentPage} / {pagination.totalPages}
                        </span>

                        <button
                            type="button"
                            onClick={pagination.nextPage}
                            disabled={!pagination.hasNext}
                            className="min-h-[44px] px-3.5 rounded-xl bg-[#0B0B0F] border border-white/15 text-xs font-bold text-white inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer active:bg-white/10"
                        >
                            <span>Next</span>
                            <ChevronRight size={15} />
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#D25026]">
                        <User size={20} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h3 className="text-base font-black uppercase tracking-widest text-slate-900 italic">
                                Daftar Pemain
                            </h3>
                            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-black uppercase tracking-wider">
                                {memberSearch.trim()
                                    ? `${players.length} dari ${totalPlayers} Anggota`
                                    : `${totalPlayers} Anggota`}
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 font-medium mt-0.5">
                            Daftar lengkap ukuran, nomor punggung, dan status kesiapan jersey anggota tim
                        </p>
                    </div>
                </div>

                <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={memberSearch}
                        onChange={(e) => onMemberSearchChange(e.target.value)}
                        placeholder="Cari nama pemain, nomor, atau ukuran..."
                        aria-label="Cari anggota tim"
                        className="w-full min-h-11 pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D25026] focus-visible:border-[#D25026] focus-visible:bg-white transition-all"
                    />
                    {memberSearch && (
                        <button
                            type="button"
                            onClick={() => onMemberSearchChange("")}
                            aria-label="Hapus pencarian anggota"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80">
                <div className="max-h-[420px] overflow-x-auto overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-100/90 sticky top-0 z-10 border-b border-slate-200">
                            <tr>
                                <th className="py-4 px-4 text-xs font-black text-slate-500 uppercase tracking-widest italic w-16 text-center">
                                    No
                                </th>
                                <th className="py-4 px-5 text-xs font-black text-slate-500 uppercase tracking-widest italic">
                                    Nama Pemain
                                </th>
                                <th className="py-4 px-4 text-xs font-black text-slate-500 uppercase tracking-widest italic text-center">
                                    Nomor Punggung
                                </th>
                                <th className="py-4 px-4 text-xs font-black text-slate-500 uppercase tracking-widest italic text-center">
                                    Ukuran (Size)
                                </th>
                                <th className="py-4 px-4 text-xs font-black text-slate-500 uppercase tracking-widest italic text-center">
                                    Tipe Lengan
                                </th>
                                <th className="py-4 px-4 text-xs font-black text-slate-500 uppercase tracking-widest italic text-center">
                                    Status Baju
                                </th>
                                <th className="py-4 px-4 text-xs font-black text-slate-500 uppercase tracking-widest italic text-center">
                                    Status Celana
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60 bg-white">
                            {players.length > 0 ? (
                                players.map((p, idx) => {
                                    const { sizeOnly, sleeve } = parsePlayerSizeAndSleeve(p.playerSize);
                                    return (
                                        <tr
                                            key={p.id || idx}
                                            className="hover:bg-slate-50/80 transition-colors"
                                        >
                                            <td className="py-4 px-4 text-sm font-bold text-slate-500 text-center font-mono">
                                                {idx + 1}
                                            </td>
                                            <td className="py-4 px-5 text-sm font-black text-slate-900 uppercase italic">
                                                {p.playerName || "-"}
                                            </td>
                                            <td className="py-4 px-4 text-sm font-black text-[#D25026] text-center font-mono">
                                                {p.playerNumber || "-"}
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <span className="bg-slate-50 px-3 py-1 rounded-lg border border-slate-200 text-xs font-black text-slate-800 uppercase">
                                                    {sizeOnly}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-sm font-semibold text-slate-600 text-center">
                                                {sleeve}
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <span
                                                    className={cn(
                                                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider",
                                                        p.statusBaju
                                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                            : "bg-slate-100 text-slate-500 border border-slate-200"
                                                    )}
                                                >
                                                    <span
                                                        className={cn(
                                                            "w-2 h-2 rounded-full",
                                                            p.statusBaju
                                                                ? "bg-emerald-500"
                                                                : "bg-slate-400"
                                                        )}
                                                    />
                                                    {p.statusBaju ? "Ready" : "Belum"}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <span
                                                    className={cn(
                                                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider",
                                                        p.statusCelana
                                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                            : "bg-slate-100 text-slate-500 border border-slate-200"
                                                    )}
                                                >
                                                    <span
                                                        className={cn(
                                                            "w-2 h-2 rounded-full",
                                                            p.statusCelana
                                                                ? "bg-emerald-500"
                                                                : "bg-slate-400"
                                                        )}
                                                    />
                                                    {p.statusCelana ? "Ready" : "Belum"}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="py-10 px-4 text-center text-sm font-semibold text-slate-400 italic"
                                    >
                                        Tidak ada anggota dengan kata kunci &ldquo;{memberSearch}&rdquo;.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
