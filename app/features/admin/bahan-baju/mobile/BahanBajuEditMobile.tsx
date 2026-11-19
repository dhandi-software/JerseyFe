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
import { useBahanBajuEdit } from "~/hooks/useBahanBajuEdit";
import { BahanStatusSelect } from "../components/BahanStatusSelect";

export function BahanBajuEditMobile() {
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
                    Memuat data bahan...
                </p>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] font-sans p-4 pb-10 space-y-4">
            {toast && (
                <Toast
                    title={toast.title}
                    variant={toast.variant}
                    onClose={() => setToast(null)}
                />
            )}

            <header className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
                <button
                    type="button"
                    onClick={() => navigate(backPath)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-950"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Kembali ke Daftar Bahan</span>
                </button>

                <div className="space-y-1">
                    <h1 className="text-lg font-bold text-slate-950 tracking-tight">
                        Edit Spesifikasi Bahan
                    </h1>
                    <p className="text-xs text-slate-600">
                        Aktor pencatat:{" "}
                        <strong className="font-bold text-slate-900">
                            {actorRoleLabel} ({actorName})
                        </strong>
                        {id ? ` • ${String(id).slice(0, 8)}` : ""}
                    </p>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="space-y-4">
                <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                        <span className="text-[11px] font-bold text-slate-500">
                            Bagian 1 dari 3
                        </span>
                        <h2 className="text-sm font-bold text-slate-950">
                            Identitas & Spesifikasi Katalog
                        </h2>
                    </div>

                    <div className="space-y-3.5">
                        <div className="space-y-1">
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

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Status Ketersediaan <span className="text-red-500">*</span>
                            </label>
                            <BahanStatusSelect
                                id="status-bahan-edit-mobile"
                                value={status}
                                onChange={setStatus}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Harga Jual Satuan di Katalog (Rp) <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-bold">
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

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Karakteristik & Deskripsi Bahan
                            </label>
                            <textarea
                                value={deskripsi}
                                onChange={(e) => setDeskripsi(e.target.value)}
                                className="w-full min-h-[90px] p-3.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 resize-y focus:outline-none focus:ring-2 focus:ring-slate-900 leading-relaxed"
                            />
                        </div>
                    </div>
                </section>

                <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                        <span className="text-[11px] font-bold text-slate-500">
                            Bagian 2 dari 3
                        </span>
                        <h2 className="text-sm font-bold text-slate-950">
                            Data Modal, Nota & Catatan Perubahan
                        </h2>
                    </div>

                    <div className="space-y-3.5">
                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Total Harga Beli / Modal Bahan (Rp) <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-bold">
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

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Catatan Alasan Perubahan (Wajib) <span className="text-red-500">*</span>
                            </label>
                            <input
                                required
                                type="text"
                                value={keteranganUbah}
                                onChange={(e) => setKeteranganUbah(e.target.value)}
                                placeholder="Contoh: Revisi status stok atau harga..."
                                className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                        </div>

                        <div className="space-y-1.5">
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
                                            className="text-xs font-semibold text-blue-600 underline"
                                        >
                                            Lihat
                                        </a>
                                        <button
                                            type="button"
                                            onClick={handleRemoveBuktiNota}
                                            className="text-xs font-semibold text-red-600 inline-flex items-center gap-1"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                            <span>Ganti</span>
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="relative w-full min-h-[110px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                                {buktiNotaPreview && !deleteBuktiNota ? (
                                    buktiNotaPreview.endsWith(".pdf") ||
                                    buktiNotaFile?.type === "application/pdf" ? (
                                        <div className="w-full flex items-center gap-3 text-left">
                                            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0">
                                                <FileText className="w-4 h-4" />
                                                <span className="text-[8px] font-bold uppercase">
                                                    PDF
                                                </span>
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs font-bold text-slate-900 truncate">
                                                    {buktiNotaFile?.name || "Nota PDF Tersimpan"}
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-full flex items-center gap-3 text-left">
                                            <img
                                                src={buktiNotaPreview}
                                                alt="Pratinjau Nota"
                                                className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0 bg-white"
                                            />
                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs font-bold text-slate-900 truncate">
                                                    {buktiNotaFile?.name || "Bukti Nota Tersimpan"}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                ) : (
                                    <div className="space-y-1">
                                        <ImagePlus className="w-5 h-5 text-slate-500 mx-auto" />
                                        <p className="text-xs font-bold text-slate-800">
                                            Unggah Bukti Nota Baru
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            JPG, PNG, atau PDF (Maks. 5MB)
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

                <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                        <div>
                            <span className="text-[11px] font-bold text-slate-500">
                                Bagian 3 dari 3
                            </span>
                            <h2 className="text-sm font-bold text-slate-950">
                                Foto Sampel Katalog
                            </h2>
                        </div>
                        {imagePreview && (
                            <button
                                type="button"
                                onClick={handleRemoveImage}
                                className="text-xs font-semibold text-red-600 inline-flex items-center gap-1"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Ganti Foto</span>
                            </button>
                        )}
                    </div>

                    <div className="relative w-full aspect-[4/3] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center overflow-hidden">
                        {imagePreview ? (
                            <img
                                src={imagePreview}
                                alt="Pratinjau Katalog"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="p-4 text-center space-y-1.5">
                                <ImagePlus className="w-5 h-5 text-slate-500 mx-auto" />
                                <p className="text-xs font-bold text-slate-800">
                                    Unggah Foto Sampel Bahan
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
                </section>

                <div className="grid grid-cols-2 gap-3 pt-1">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate(backPath)}
                        className="h-11 border-slate-300 bg-white hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-xs"
                    >
                        <X className="w-4 h-4 mr-1.5" />
                        Batal
                    </Button>
                    <Button
                        type="submit"
                        disabled={isSubmitting || !keteranganUbah}
                        className="h-11 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs"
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
            </form>
        </div>
    );
}
