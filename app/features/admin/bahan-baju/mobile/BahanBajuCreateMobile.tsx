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

export function BahanBajuCreateMobile() {
    const {
        actorRoleLabel,
        actorName,
        backPath,
        isSubmitting,
        toast,
        setToast,
        validationErrors,
        clearFieldError,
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
        <div className="w-full min-h-full bg-[#FAFAFA] p-4 pb-24 space-y-4">
            {toast && (
                <div className="fixed top-16 left-4 right-4 z-[9999]">
                    <Toast
                        title={toast.title}
                        variant={toast.variant}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <header className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                <button
                    type="button"
                    onClick={() => navigate(backPath)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-950 cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Kembali ke Daftar Bahan</span>
                </button>

                <div className="space-y-1">
                    <h1 className="text-lg font-bold text-slate-950 tracking-tight">
                        Tambah Bahan Baju Baru
                    </h1>
                    <p className="text-xs text-slate-600 leading-relaxed">
                        Aktor pencatat riwayat:{" "}
                        <strong className="font-bold text-slate-900">
                            {actorRoleLabel} ({actorName})
                        </strong>
                    </p>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Langkah 1 */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                        <span className="text-[11px] font-bold text-slate-500">
                            Langkah 1 dari 3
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
                                type="text"
                                value={nama}
                                onChange={(e) => {
                                    setNama(e.target.value);
                                    clearFieldError("nama");
                                }}
                                placeholder="Contoh: Dryfit Milano Premium"
                                className={cn(
                                    "w-full min-h-[44px] px-3.5 bg-white border rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D25026]/25 focus:border-[#D25026]",
                                    validationErrors.nama ? "border-red-500 bg-red-50/30" : "border-slate-300",
                                )}
                            />
                            {validationErrors.nama && (
                                <p className="text-xs font-semibold text-red-600">{validationErrors.nama}</p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Status Ketersediaan <span className="text-red-500">*</span>
                            </label>
                            <BahanStatusSelect
                                id="status-bahan-mobile"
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
                                    type="text"
                                    inputMode="numeric"
                                    value={formatThousands(harga)}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(/[^0-9]/g, "");
                                        setHarga(val === "" ? "" : Number(val));
                                        clearFieldError("harga");
                                    }}
                                    placeholder="150.000"
                                    className={cn(
                                        "w-full min-h-[44px] pl-9 pr-3.5 bg-white border rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D25026]/25 focus:border-[#D25026]",
                                        validationErrors.harga ? "border-red-500 bg-red-50/30" : "border-slate-300",
                                    )}
                                />
                            </div>
                            {validationErrors.harga && (
                                <p className="text-xs font-semibold text-red-600">{validationErrors.harga}</p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-800">
                                Karakteristik & Deskripsi Bahan
                            </label>
                            <textarea
                                value={deskripsi}
                                onChange={(e) => setDeskripsi(e.target.value)}
                                placeholder="Jelaskan tekstur kain, daya serap keringat, dan kecocokan olahraga..."
                                className="w-full min-h-[96px] p-3.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 resize-y focus:outline-none focus:ring-2 focus:ring-slate-900 leading-relaxed"
                            />
                        </div>
                    </div>
                </section>

                {/* Langkah 2 */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                        <span className="text-[11px] font-bold text-slate-500">
                            Langkah 2 dari 3
                        </span>
                        <h2 className="text-sm font-bold text-slate-950">
                            Data Pembelian & Bukti Nota Internal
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
                                    type="text"
                                    inputMode="numeric"
                                    value={formatThousands(hargaBeli)}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(/[^0-9]/g, "");
                                        setHargaBeli(val === "" ? "" : Number(val));
                                        clearFieldError("hargaBeli");
                                    }}
                                    placeholder="100.000"
                                    className={cn(
                                        "w-full min-h-[44px] pl-9 pr-3.5 bg-white border rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D25026]/25 focus:border-[#D25026]",
                                        validationErrors.hargaBeli ? "border-red-500 bg-red-50/30" : "border-slate-300",
                                    )}
                                />
                            </div>
                            {validationErrors.hargaBeli && (
                                <p className="text-xs font-semibold text-red-600">{validationErrors.hargaBeli}</p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label className="block text-xs font-bold text-slate-800">
                                    Lampiran Bukti Nota <span className="text-red-500">*</span>
                                </label>
                                {buktiNota && (
                                    <button
                                        type="button"
                                        onClick={handleRemoveBuktiNota}
                                        className="text-xs font-semibold text-red-600 inline-flex items-center gap-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        <span>Hapus</span>
                                    </button>
                                )}
                            </div>

                            <div className="relative w-full min-h-[120px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                                {buktiNotaPreview ? (
                                    <div className="w-full flex items-center gap-3 text-left">
                                        <img
                                            src={buktiNotaPreview}
                                            alt="Pratinjau Nota"
                                            className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0 bg-white"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-slate-900 truncate">
                                                {buktiNota?.name || "Bukti Nota Terpilih"}
                                            </p>
                                            <p className="text-[11px] text-slate-500 mt-0.5">
                                                Ketuk area ini untuk mengganti file nota.
                                            </p>
                                        </div>
                                    </div>
                                ) : buktiNota && buktiNotaType === "application/pdf" ? (
                                    <div className="w-full flex items-center gap-3 text-left">
                                        <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0">
                                            <FileText className="w-4 h-4" />
                                            <span className="text-[8px] font-bold uppercase">
                                                PDF
                                            </span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-slate-900 truncate">
                                                {buktiNota.name}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                Ketuk untuk mengganti file PDF.
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-1">
                                        <ImagePlus className="w-5 h-5 text-slate-500 mx-auto" />
                                        <p className="text-xs font-bold text-slate-800">
                                            Unggah Bukti Nota
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            JPG, PNG, atau PDF (Maks. 5MB)
                                        </p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.pdf"
                                    onChange={handleBuktiNotaChange}
                                    aria-label="Unggah Bukti Nota"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                            </div>
                            {validationErrors.buktiNota && (
                                <p className="text-xs font-semibold text-red-600">{validationErrors.buktiNota}</p>
                            )}
                        </div>
                    </div>
                </section>

                {/* Langkah 3 */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                        <div>
                            <span className="text-[11px] font-bold text-slate-500">
                                Langkah 3 dari 3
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
                                <span>Hapus</span>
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
                                <p className="text-[11px] text-slate-500">
                                    JPG atau PNG (Maks. 5MB)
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

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-500 uppercase">
                                Ringkasan Katalog
                            </span>
                            <span
                                className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-bold border",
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
                        <p className="text-xs font-bold text-slate-900 truncate">
                            {nama.trim() || "Nama bahan belum diisi"}
                        </p>
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
                            <span className="text-slate-500">Harga Katalog</span>
                            <span className="font-bold text-slate-950">
                                {harga ? `Rp ${formatThousands(harga)}` : "Rp 0"}
                            </span>
                        </div>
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
                        disabled={isSubmitting}
                        className="h-11 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs"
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
            </form>
        </div>
    );
}
