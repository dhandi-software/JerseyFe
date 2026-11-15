import { Button } from "~/components/ui/button";
import { Save, X, Loader2, ArrowLeft, ImagePlus } from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { useBahanBajuEdit } from "~/hooks/useBahanBajuEdit";

export function BahanBajuEditDesktop() {
    const {
        id,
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
            <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-6">
                <div className="relative">
                    <div className="w-20 h-20 rounded-full border-4 border-slate-100 border-t-blue-500 animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 bg-white rounded-full shadow-sm"></div>
                    </div>
                </div>
                <p className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] italic animate-pulse">Syncing Data...</p>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] font-geist p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] -mr-80 -mt-80"></div>
            
            {toast && <Toast title={toast.title} variant={toast.variant} onClose={() => setToast(null)} />}
            
            <div className="w-full relative z-10">
                <Button 
                    variant="ghost" 
                    onClick={() => navigate(backPath)}
                    className="mb-10 text-slate-500 hover:text-slate-900 rounded-2xl px-6 bg-white shadow-sm border border-slate-100 group transition-all"
                >
                    <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-bold text-sm tracking-tight uppercase">Kembali</span>
                </Button>

                <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/40">
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[9px] font-black uppercase tracking-[0.2em] mb-3">
                                Inventory Management / Update
                            </div>
                            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">Edit Bahan Baku</h1>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2 italic leading-relaxed">Perbarui informasi spesifikasi atau sesuaikan stok fisik di gudang.</p>
                        </div>
                        {id && (
                            <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-right shrink-0">
                                <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Unique ID (UUID)</span>
                                <span className="block text-xs font-mono font-bold text-slate-700 mt-0.5">{id}</span>
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-12 gap-8">
                            {/* Image Upload Area */}
                            <div className="col-span-4 space-y-4">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic ml-1 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                    Katalog Visual
                                </label>
                                <div className="relative group w-full aspect-square rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-white hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 flex flex-col items-center justify-center overflow-hidden cursor-pointer">
                                    {imagePreview ? (
                                        <>
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-105" />
                                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-sm">
                                                <Button 
                                                    type="button"
                                                    variant="destructive"
                                                    onClick={(e) => { e.stopPropagation(); handleRemoveImage(); }}
                                                    className="rounded-xl font-bold uppercase tracking-widest text-[10px] px-6 h-10 shadow-lg"
                                                >
                                                    Ganti Gambar
                                                </Button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
                                            <div className="w-16 h-16 rounded-2xl bg-white shadow flex items-center justify-center text-slate-300 group-hover:text-orange-500 group-hover:scale-105 transition-all duration-300">
                                                <ImagePlus className="w-6 h-6" />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="block text-xs font-black text-slate-900 uppercase">Upload Katalog</span>
                                                <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest">Max file size: 5MB</span>
                                            </div>
                                        </div>
                                    )}
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                </div>

                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic ml-1 flex items-center gap-2 mt-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                    Upload Bukti Nota
                                </label>
                                <div className="relative group w-full aspect-square rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-white hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 flex flex-col items-center justify-center overflow-hidden cursor-pointer">
                                    {buktiNotaPreview && !deleteBuktiNota && !buktiNotaFile ? (
                                        <>
                                            {buktiNotaPreview.endsWith('.pdf') ? (
                                                <div className="flex flex-col items-center justify-center p-4 text-center space-y-3">
                                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500">
                                                        <span className="font-black text-lg">PDF</span>
                                                    </div>
                                                    <span className="block text-[10px] font-bold text-slate-600 truncate w-full px-4">Nota Lama</span>
                                                </div>
                                            ) : (
                                                <img src={buktiNotaPreview} alt="Preview Nota" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            )}
                                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center backdrop-blur-sm gap-2">
                                                <a href={buktiNotaPreview} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="px-6 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest text-[10px] shadow-lg">Lihat Nota</a>
                                                <Button 
                                                    type="button"
                                                    variant="destructive"
                                                    onClick={(e) => { e.stopPropagation(); handleRemoveBuktiNota(); }}
                                                    className="rounded-xl font-bold uppercase tracking-widest text-[10px] px-6 h-9 shadow-lg mt-2"
                                                >
                                                    Ganti Nota
                                                </Button>
                                            </div>
                                        </>
                                    ) : buktiNotaPreview && buktiNotaFile ? (
                                        <>
                                            <img src={buktiNotaPreview} alt="Preview Nota Baru" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-sm">
                                                <Button 
                                                    type="button"
                                                    variant="destructive"
                                                    onClick={(e) => { e.stopPropagation(); handleRemoveBuktiNota(); }}
                                                    className="rounded-xl font-bold uppercase tracking-widest text-[10px] px-6 h-9 shadow-lg"
                                                >
                                                    Batal Ganti
                                                </Button>
                                            </div>
                                        </>
                                    ) : buktiNotaFile && buktiNotaFile.type === 'application/pdf' ? (
                                        <>
                                            <div className="flex flex-col items-center justify-center p-4 text-center space-y-3">
                                                <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500">
                                                    <span className="font-black text-lg">PDF</span>
                                                </div>
                                                <span className="block text-[10px] font-bold text-slate-600 truncate w-full px-4">{buktiNotaFile.name}</span>
                                            </div>
                                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-sm">
                                                <Button 
                                                    type="button"
                                                    variant="destructive"
                                                    onClick={(e) => { e.stopPropagation(); handleRemoveBuktiNota(); }}
                                                    className="rounded-xl font-bold uppercase tracking-widest text-[10px] px-6 h-9 shadow-lg"
                                                >
                                                    Batal Ganti
                                                </Button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center p-4 text-center space-y-3">
                                            <div className="w-10 h-10 rounded-2xl bg-slate-50 shadow flex items-center justify-center text-slate-350 group-hover:text-orange-500 group-hover:scale-105 transition-all duration-300">
                                                <ImagePlus className="w-4 h-4" />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="block text-[10px] font-black text-slate-900 uppercase">Upload Nota</span>
                                                <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">JPG, PNG, PDF<br/>Max: 5MB</span>
                                            </div>
                                        </div>
                                    )}
                                    {(!buktiNotaPreview || deleteBuktiNota || buktiNotaFile) && (
                                        <input 
                                            type="file" 
                                            accept=".jpg,.jpeg,.png,.pdf"
                                            onChange={handleBuktiNotaChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                    )}
                                </div>
                            </div>

                            {/* Text Inputs Area */}
                            <div className="col-span-8 space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic ml-1">Nama Bahan</label>
                                        <input 
                                            required
                                            type="text" 
                                            value={nama}
                                            onChange={(e) => setNama(e.target.value)}
                                            className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all shadow-sm"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic ml-1">Harga Satuan (Rp)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-black italic">Rp</span>
                                            <input 
                                                required
                                                type="text" 
                                                value={formatThousands(harga)}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/[^0-9]/g, "");
                                                    setHarga(val === "" ? "" : Number(val));
                                                }}
                                                className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all shadow-sm"
                                            />
                                        </div>
                                    </div>
                                </div>


                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic ml-1">Status Ketersediaan</label>
                                        <select 
                                            required
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all shadow-sm"
                                        >
                                            <option value="Tersedia">Tersedia</option>
                                            <option value="Menipis">Tipis / Menipis</option>
                                            <option value="Habis">Habis</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-orange-600 uppercase tracking-widest italic ml-1 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                            Total Harga Beli / Modal Keseluruhan (Rp)
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-black italic">Rp</span>
                                            <input 
                                                required
                                                type="text" 
                                                value={formatThousands(hargaBeli)}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/[^0-9]/g, "");
                                                    setHargaBeli(val === "" ? "" : Number(val));
                                                }}
                                                placeholder="100.000"
                                                className="w-full h-11 pl-10 pr-4 bg-orange-50 border border-orange-200 rounded-xl text-sm font-semibold text-orange-900 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-400 transition-all placeholder:text-orange-300 shadow-sm"
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest italic ml-1">Karakteristik Bahan</label>
                                    <textarea 
                                        value={deskripsi}
                                        onChange={(e) => setDeskripsi(e.target.value)}
                                        className="w-full min-h-[120px] p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-650 resize-none focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all leading-relaxed shadow-sm"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-orange-650 uppercase tracking-widest italic ml-1">Log Catatan Perubahan (Wajib)</label>
                                    <input 
                                        required
                                        type="text" 
                                        value={keteranganUbah}
                                        onChange={(e) => setKeteranganUbah(e.target.value)}
                                        placeholder="Alasan perubahan (contoh: Perubahan status ketersediaan stok, revisi deskripsi)"
                                        className="w-full h-11 px-4 bg-orange-50 border border-orange-100 rounded-xl text-sm font-semibold text-orange-850 focus:outline-none focus:ring-4 focus:ring-orange-500/5 focus:border-orange-400 focus:bg-white transition-all placeholder:text-orange-200 shadow-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-100">
                            <Button 
                                type="button"
                                variant="outline"
                                onClick={() => navigate(backPath)}
                                className="h-11 px-6 border-slate-200 hover:bg-slate-50 text-slate-500 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all flex items-center group"
                            >
                                <X className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" /> 
                                Batal
                            </Button>
                            <Button 
                                type="submit"
                                disabled={isSubmitting || !keteranganUbah}
                                className="h-11 px-8 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-md transition-all active:scale-95 flex items-center justify-center group"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" /> 
                                        Simpan Perubahan
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
