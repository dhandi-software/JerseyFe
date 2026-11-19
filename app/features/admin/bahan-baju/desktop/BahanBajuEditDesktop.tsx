import { Button } from "~/components/ui/button";
import {
    Save,
    X,
    Loader2,
    ArrowLeft,
    ImagePlus,
    FileText,
    Trash2,
} from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { cn } from "~/lib/utils";
import { useBahanBajuEdit } from "~/hooks/useBahanBajuEdit";
import { BahanStatusSelect } from "../components/BahanStatusSelect";

export function BahanBajuEditDesktop() {
    const {
        id,
        actorRoleLabel,
        actorName,
        backPath,
        loading,
        isSubmitting,
        toast,
        setToast,
        nama,
        setNama,
        deskripsi,
        setDeskripsi,
        status,
        setStatus,
        harga,
        setHarga,
        hargaBeli,
        setHargaBeli,
        keteranganUbah,
        setKeteranganUbah,
        imagePreview,
        handleImageChange,
        handleRemoveImage,
        buktiNotaFile,
        buktiNotaPreview,
        deleteBuktiNota,
        handleBuktiNotaChange,
        handleRemoveBuktiNota,
        formatThousands,
        handleSubmit,
        navigate,
    } = useBahanBajuEdit();

    if (loading) {
        return (
            <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
                <p className="text-xs font-semibold text-slate-500">
                    Memuat data bahan baju...
                </p>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] font-sans p-6 lg:p-10">
            {toast && (
                <Toast
                    title={toast.title}
                    variant={toast.variant}
                    onClose={() => setToast(null)}
                />
            )}

            <div className="max-w-[1536px] mx-auto space-y-6">
                <header className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                            <button
                                type="button"
                                onClick={() => navigate(backPath)}
                                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>Manajemen Bahan Baju</span>
                            </button>
                            <span>/</span>
                            <span className="text-slate-900 font-bold">
                                Edit Bahan
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold text-slate-950 tracking-tight">
                            Perbarui Spesifikasi Bahan Baju
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600">
                            Perbarui detail katalog, status ketersediaan, atau bukti nota dan catat alasan perubahan.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        {id && (
                            <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-right">
                                <span className="block text-[10px] font-medium text-slate-500">
                                    Kode Referensi
                                </span>
                                <span className="block text-xs font-mono font-bold text-slate-800">
                                    {id}
                                </span>
                            </div>
                        )}
                        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2 text-right">
                            <span className="block text-[10px] font-medium text-slate-500">
                                Pencatat Riwayat (Aktor)
                            </span>
                            <span className="block text-xs sm:text-sm font-bold text-slate-900">
                                {actorRoleLabel} ({actorName})
                            </span>
                        </div>
                    </div>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-8 space-y-6">
                            {/* Langkah 1 */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
                                <div className="border-b border-slate-200 pb-4">
                                    <span className="text-xs font-bold text-slate-500">
                                        Bagian 1 dari 3
                                    </span>
                                    <h2 className="text-base sm:text-lg font-bold text-slate-950">
                                        Identitas & Spesifikasi Katalog
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-1.5 sm:col-span-2">
                                        <label className="block text-xs font-bold text-slate-800">
                                            Nama Bahan Kain <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            value={nama}
                                            onChange={(e) => setNama(e.target.value)}
                                            className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor="status-bahan"
                                            className="block text-xs font-bold text-slate-800"
                                        >
                                            Status Ketersediaan Bahan <span className="text-red-500">*</span>
                                        </label>
                                        <BahanStatusSelect
                                            id="status-bahan"
                                            value={status}
                                            onChange={setStatus}
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-bold text-slate-800">
                                            Harga Jual Satuan di Katalog (Rp) <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">
                                                Rp
                                            </span>
                                            <input
                                                required
                                                type="text"
                                                value={formatThousands(harga)}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/[^0-9]/g, "");
                                                    setHarga(val === "" ? "" : Number(val));
                                                }}
                                                className="w-full h-11 pl-9 pr-3.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5 sm:col-span-2">
                                        <label className="block text-xs font-bold text-slate-800">
                                            Karakteristik & Deskripsi Bahan
                                        </label>
                                        <textarea
                                            value={deskripsi}
                                            onChange={(e) => setDeskripsi(e.target.value)}
                                            className="w-full min-h-[100px] p-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 resize-y focus:outline-none focus:ring-2 focus:ring-slate-900 leading-relaxed"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Langkah 2 */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
                                <div className="border-b border-slate-200 pb-4">
                                    <span className="text-xs font-bold text-slate-500">
                                        Bagian 2 dari 3
                                    </span>
                                    <h2 className="text-base sm:text-lg font-bold text-slate-950">
                                        Data Pembelian, Bukti Nota & Catatan Perubahan
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className="block text-xs font-bold text-slate-800">
                                                Total Harga Beli / Modal Bahan (Rp) <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">
                                                    Rp
                                                </span>
                                                <input
                                                    required
                                                    type="text"
                                                    value={formatThousands(hargaBeli)}
                                                    onChange={(e) => {
                                                        const val = e.target.value.replace(/[^0-9]/g, "");
                                                        setHargaBeli(val === "" ? "" : Number(val));
                                                    }}
                                                    className="w-full h-11 pl-9 pr-3.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="block text-xs font-bold text-slate-800">
                                                Catatan Alasan Perubahan (Wajib) <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                value={keteranganUbah}
                                                onChange={(e) => setKeteranganUbah(e.target.value)}
                                                placeholder="Contoh: Perubahan status stok menjadi Menipis / Revisi harga"
                                                className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <label className="block text-xs font-bold text-slate-800">
                                                Lampiran Bukti Nota
                                            </label>
                                            {buktiNotaPreview && !deleteBuktiNota && (
                                                <div className="flex items-center gap-3">
                                                    <a
                                                        href={buktiNotaPreview}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-xs font-semibold text-blue-600 hover:underline"
                                                    >
                                                        Lihat Nota
                                                    </a>
                                                    <button
                                                        type="button"
                                                        onClick={handleRemoveBuktiNota}
                                                        className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                        <span>Ganti / Hapus</span>
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        <div className="relative w-full min-h-[140px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100/70 transition-colors flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                                            {buktiNotaPreview && !deleteBuktiNota ? (
                                                buktiNotaPreview.endsWith(".pdf") ||
                                                buktiNotaFile?.type === "application/pdf" ? (
                                                    <div className="w-full flex items-center gap-3.5 text-left">
                                                        <div className="w-14 h-14 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0">
                                                            <FileText className="w-5 h-5" />
                                                            <span className="text-[9px] font-bold uppercase mt-0.5">
                                                                PDF
                                                            </span>
                                                        </div>
                                                        <div className="min-w-0 flex-1 space-y-1">
                                                            <p className="text-xs font-bold text-slate-900 truncate">
                                                                {buktiNotaFile?.name || "Dokumen Nota Tersimpan"}
                                                            </p>
                                                            <p className="text-[11px] text-slate-500">
                                                                Klik Ganti / Hapus di atas untuk mengubah file nota.
                                                            </p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="w-full flex items-center gap-3.5 text-left">
                                                        <img
                                                            src={buktiNotaPreview}
                                                            alt="Pratinjau Nota"
                                                            className="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0 bg-white"
                                                        />
                                                        <div className="min-w-0 flex-1 space-y-1">
                                                            <p className="text-xs font-bold text-slate-900 truncate">
                                                                {buktiNotaFile?.name || "Bukti Nota Tersimpan"}
                                                            </p>
                                                            <p className="text-[11px] text-slate-500">
                                                                Klik Ganti / Hapus di atas jika ingin mengganti file.
                                                            </p>
                                                        </div>
                                                    </div>
                                                )
                                            ) : (
                                                <div className="space-y-1.5 py-2">
                                                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 mx-auto">
                                                        <ImagePlus className="w-5 h-5" />
                                                    </div>
                                                    <p className="text-xs font-bold text-slate-800">
                                                        Unggah Bukti Nota Baru
                                                    </p>
                                                    <p className="text-[11px] text-slate-500">
                                                        Format JPG, PNG, atau PDF (Maks. 5MB)
                                                    </p>
                                                </div>
                                            )}

                                            {(!buktiNotaPreview || deleteBuktiNota) && (
                                                <input
                                                    type="file"
                                                    accept=".jpg,.jpeg,.png,.pdf"
                                                    onChange={handleBuktiNotaChange}
                                                    aria-label="Unggah Bukti Nota"
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Langkah 3 */}
                        <div className="lg:col-span-4 space-y-6">
                            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                                <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
                                    <div>
                                        <span className="text-xs font-bold text-slate-500">
                                            Bagian 3 dari 3
                                        </span>
                                        <h2 className="text-base font-bold text-slate-950">
                                            Foto Sampel Katalog
                                        </h2>
                                    </div>
                                    {imagePreview && (
                                        <button
                                            type="button"
                                            onClick={handleRemoveImage}
                                            className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                            <span>Ganti Foto</span>
                                        </button>
                                    )}
                                </div>

                                <div className="relative w-full aspect-[4/3] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100/70 transition-colors flex flex-col items-center justify-center overflow-hidden">
                                    {imagePreview ? (
                                        <img
                                            src={imagePreview}
                                            alt="Pratinjau Katalog"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="p-6 text-center space-y-2">
                                            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 mx-auto">
                                                <ImagePlus className="w-5 h-5" />
                                            </div>
                                            <p className="text-xs font-bold text-slate-800">
                                                Unggah Foto Sampel Bahan
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                Format JPG atau PNG (Maks. 5MB)
                                            </p>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        aria-label="Unggah Foto Katalog"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                </div>

                                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            Ringkasan Katalog
                                        </span>
                                        <span
                                            className={cn(
                                                "px-2.5 py-0.5 rounded-full text-[11px] font-bold border",
                                                status === "Tersedia"
                                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                    : status === "Menipis"
                                                      ? "bg-amber-50 text-amber-700 border-amber-200"
                                                      : "bg-red-50 text-red-700 border-red-200",
                                            )}
                                        >
                                            {status === "Menipis" ? "Tipis" : status}
                                        </span>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 truncate">
                                        {nama.trim() || "Nama bahan"}
                                    </p>
                                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                                        <span className="text-slate-500 font-medium">
                                            Harga Katalog
                                        </span>
                                        <span className="font-bold text-slate-950">
                                            {harga
                                                ? `Rp ${formatThousands(harga)}`
                                                : "Rp 0"}
                                        </span>
                                    </div>
                                </div>
                            </section>

                            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-end gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate(backPath)}
                                    className="h-11 px-5 border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-xs flex-1"
                                >
                                    <X className="w-4 h-4 mr-1.5" />
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting || !keteranganUbah}
                                    className="h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs flex-1"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            <Save className="w-4 h-4 mr-1.5" />
                                            Simpan Perubahan
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
