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
import { useBahanBajuCreate } from "~/hooks/useBahanBajuCreate";
import { BahanStatusSelect } from "../components/BahanStatusSelect";

export function BahanBajuCreateDesktop() {
    const {
        actorRoleLabel,
        actorName,
        backPath,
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
        buktiNota,
        buktiNotaPreview,
        buktiNotaType,
        handleBuktiNotaChange,
        handleRemoveBuktiNota,
        imagePreview,
        handleImageChange,
        handleRemoveImage,
        formatThousands,
        handleSubmit,
        navigate,
    } = useBahanBajuCreate();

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
                                Tambah Bahan Baru
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold text-slate-950 tracking-tight">
                            Formulir Pendaftaran Bahan Baju
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600">
                            Lengkapi 3 tahapan di bawah ini untuk mendaftarkan bahan ke daftar penyubliman dan katalog pelanggan.
                        </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-right shrink-0">
                        <span className="block text-[11px] font-medium text-slate-500">
                            Pencatat Riwayat (Aktor)
                        </span>
                        <span className="block text-xs sm:text-sm font-bold text-slate-900">
                            {actorRoleLabel} ({actorName})
                        </span>
                    </div>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-8 space-y-6">
                            {/* Langkah 1: Informasi Katalog & Spesifikasi Bahan */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
                                <div className="border-b border-slate-200 pb-4 flex items-baseline justify-between gap-4">
                                    <div>
                                        <span className="text-xs font-bold text-slate-500">
                                            Langkah 1 dari 3
                                        </span>
                                        <h2 className="text-base sm:text-lg font-bold text-slate-950">
                                            Identitas & Spesifikasi Katalog
                                        </h2>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Informasi ini akan ditampilkan pada daftar bahan dan halaman katalog pelanggan.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-1.5 sm:col-span-2">
                                        <label
                                            htmlFor="nama-bahan"
                                            className="block text-xs font-bold text-slate-800"
                                        >
                                            Nama Bahan Kain <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            id="nama-bahan"
                                            required
                                            type="text"
                                            value={nama}
                                            onChange={(e) => setNama(e.target.value)}
                                            placeholder="Contoh: Dryfit Milano Premium / Dryfit Brazil Emboss"
                                            className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400"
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
                                        <label
                                            htmlFor="harga-jual"
                                            className="block text-xs font-bold text-slate-800"
                                        >
                                            Harga Jual Satuan di Katalog (Rp) <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">
                                                Rp
                                            </span>
                                            <input
                                                id="harga-jual"
                                                required
                                                type="text"
                                                value={formatThousands(harga)}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/[^0-9]/g, "");
                                                    setHarga(val === "" ? "" : Number(val));
                                                }}
                                                placeholder="150.000"
                                                className="w-full h-11 pl-9 pr-3.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5 sm:col-span-2">
                                        <label
                                            htmlFor="deskripsi-bahan"
                                            className="block text-xs font-bold text-slate-800"
                                        >
                                            Karakteristik & Deskripsi Bahan
                                        </label>
                                        <textarea
                                            id="deskripsi-bahan"
                                            value={deskripsi}
                                            onChange={(e) => setDeskripsi(e.target.value)}
                                            placeholder="Jelaskan tekstur kain, pori-pori bahan, daya serap keringat, dan kecocokan untuk cabang olahraga..."
                                            className="w-full min-h-[110px] p-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 resize-y focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 leading-relaxed placeholder:text-slate-400"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Langkah 2: Data Modal & Bukti Nota Pembelian Internal */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
                                <div className="border-b border-slate-200 pb-4 flex items-baseline justify-between gap-4">
                                    <div>
                                        <span className="text-xs font-bold text-slate-500">
                                            Langkah 2 dari 3
                                        </span>
                                        <h2 className="text-base sm:text-lg font-bold text-slate-950">
                                            Data Pembelian & Bukti Nota Internal
                                        </h2>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Data harga beli dan lampiran nota hanya dapat dilihat oleh staf internal (Admin, Tim Desain, Gudang, dan Manager).
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                                    <div className="space-y-2">
                                        <label
                                            htmlFor="harga-beli"
                                            className="block text-xs font-bold text-slate-800"
                                        >
                                            Total Harga Beli / Modal Bahan (Rp) <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">
                                                Rp
                                            </span>
                                            <input
                                                id="harga-beli"
                                                required
                                                type="text"
                                                value={formatThousands(hargaBeli)}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/[^0-9]/g, "");
                                                    setHargaBeli(val === "" ? "" : Number(val));
                                                }}
                                                placeholder="100.000"
                                                className="w-full h-11 pl-9 pr-3.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400"
                                            />
                                        </div>
                                        <p className="text-[11px] text-slate-500 leading-relaxed">
                                            Masukkan nominal sesuai kwitansi atau nota belanja bahan dari supplier.
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <label className="block text-xs font-bold text-slate-800">
                                                Lampiran Bukti Nota <span className="text-red-500">*</span>
                                            </label>
                                            {buktiNota && (
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveBuktiNota}
                                                    className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                    <span>Hapus File</span>
                                                </button>
                                            )}
                                        </div>

                                        <div className="relative w-full min-h-[140px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100/70 transition-colors flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                                            {buktiNotaPreview ? (
                                                <div className="w-full flex items-center gap-3.5 text-left">
                                                    <img
                                                        src={buktiNotaPreview}
                                                        alt="Pratinjau Nota"
                                                        className="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0 bg-white"
                                                    />
                                                    <div className="min-w-0 flex-1 space-y-1">
                                                        <p className="text-xs font-bold text-slate-900 truncate">
                                                            {buktiNota?.name || "Bukti Nota Terpilih"}
                                                        </p>
                                                        <p className="text-[11px] text-slate-500">
                                                            Klik area ini jika ingin mengganti file bukti nota.
                                                        </p>
                                                    </div>
                                                </div>
                                            ) : buktiNota && buktiNotaType === "application/pdf" ? (
                                                <div className="w-full flex items-center gap-3.5 text-left">
                                                    <div className="w-14 h-14 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0">
                                                        <FileText className="w-5 h-5" />
                                                        <span className="text-[9px] font-bold uppercase mt-0.5">
                                                            PDF
                                                        </span>
                                                    </div>
                                                    <div className="min-w-0 flex-1 space-y-1">
                                                        <p className="text-xs font-bold text-slate-900 truncate">
                                                            {buktiNota.name}
                                                        </p>
                                                        <p className="text-[11px] text-slate-500">
                                                            Dokumen PDF siap diunggah. Klik untuk mengganti file.
                                                        </p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-1.5 py-2">
                                                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 mx-auto">
                                                        <ImagePlus className="w-5 h-5" />
                                                    </div>
                                                    <p className="text-xs font-bold text-slate-800">
                                                        Pilih atau Tarik File Bukti Nota
                                                    </p>
                                                    <p className="text-[11px] text-slate-500">
                                                        Format JPG, PNG, atau PDF (Maks. 5MB)
                                                    </p>
                                                </div>
                                            )}

                                            <input
                                                required={!buktiNota}
                                                type="file"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onChange={handleBuktiNotaChange}
                                                aria-label="Unggah Bukti Nota"
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Langkah 3: Foto Sampel Katalog & Ringkasan Pratinjau */}
                        <div className="lg:col-span-4 space-y-6">
                            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                                <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
                                    <div>
                                        <span className="text-xs font-bold text-slate-500">
                                            Langkah 3 dari 3
                                        </span>
                                        <h2 className="text-base font-bold text-slate-950">
                                            Foto Sampel Katalog
                                        </h2>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Tampil pada kartu katalog pelanggan.
                                        </p>
                                    </div>
                                    {imagePreview && (
                                        <button
                                            type="button"
                                            onClick={handleRemoveImage}
                                            className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                            <span>Hapus</span>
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
                                                Unggah Foto Tekstur / Jersey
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

                                {/* Ringkasan Pratinjau Katalog */}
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

                                    <div className="space-y-1">
                                        <p className="text-sm font-bold text-slate-900 truncate">
                                            {nama.trim() || "Nama bahan belum diisi"}
                                        </p>
                                        <p className="text-xs text-slate-600 line-clamp-2">
                                            {deskripsi.trim() ||
                                                "Deskripsi karakteristik bahan akan tampil di sini."}
                                        </p>
                                    </div>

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
                                    className="h-11 px-5 border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-xs transition-colors flex-1"
                                >
                                    <X className="w-4 h-4 mr-1.5" />
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs transition-colors flex-1"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            <Save className="w-4 h-4 mr-1.5" />
                                            Simpan Bahan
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
