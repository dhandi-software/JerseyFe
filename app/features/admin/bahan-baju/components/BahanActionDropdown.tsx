import { Eye, Edit, Trash2, MoreHorizontal, SlidersHorizontal } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import type { BahanActionDropdownProps } from "~/types/bahanBaju";

export function BahanActionDropdown({
    itemName,
    onView,
    onEdit,
    onDelete,
    onAdjustStock,
    align = "end",
}: BahanActionDropdownProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                type="button"
                aria-label={`Aksi untuk ${itemName}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 data-[state=open]:rounded-xl data-[state=open]:border-blue-300 data-[state=open]:bg-blue-50 data-[state=open]:text-blue-700"
            >
                <MoreHorizontal className="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align={align}
                sideOffset={6}
                className="w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
            >
                <DropdownMenuItem
                    onSelect={onView}
                    className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:bg-blue-50 focus:text-blue-700"
                >
                    <Eye className="h-4 w-4 text-blue-600" />
                    <span>Lihat Detail</span>
                </DropdownMenuItem>
                {onAdjustStock && (
                    <DropdownMenuItem
                        onSelect={onAdjustStock}
                        className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:bg-orange-50 focus:text-[#D25026]"
                    >
                        <SlidersHorizontal className="h-4 w-4 text-[#D25026]" />
                        <span>Ubah Status Stok</span>
                    </DropdownMenuItem>
                )}
                <DropdownMenuItem
                    onSelect={onEdit}
                    className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:bg-orange-50 focus:text-orange-700"
                >
                    <Edit className="h-4 w-4 text-orange-600" />
                    <span>Edit Bahan</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1 bg-slate-100" />
                <DropdownMenuItem
                    variant="destructive"
                    onSelect={onDelete}
                    className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-red-600 focus:bg-red-50 focus:text-red-700"
                >
                    <Trash2 className="h-4 w-4 text-red-600" />
                    <span>Hapus Bahan</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
