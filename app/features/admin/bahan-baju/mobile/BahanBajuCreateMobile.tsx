import { Button } from "~/components/ui/button";
import { Save, X, Loader2, ArrowLeft, ImagePlus } from "lucide-react";
import { Toast } from "~/components/ui/toast";
import { useBahanBajuCreate } from "~/hooks/useBahanBajuCreate";

export function BahanBajuCreateMobile() {
    const {
        isGudang,
        backPath,
        isSubmitting,
        toast,
        setToast,
        nama,
        setNama,
        deskripsi,
        setDeskripsi,
        kuantitasKg,
        setKuantitasKg,
        rasioKonversi,
        setRasioKonversi,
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
        parsedKuantitas,
        parsedRasio,
        formatThousands,
        handleSubmit,
        navigate,
    } = useBahanBajuCreate();


    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] font-geist p-4 relative">
            {toast && <Toast title={toast.title} variant={toast.variant} onClose={() => setToast(null)} />}
            
            <div className="w-full">
                <Button 
                    variant="ghost" 
                    onClick={() => navigate(backPath)}
                    className="mb-4 text-slate-500 hover:text-slate-900 rounded-xl px-0 hover:bg-transparent group transition-all"
                >
                    <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center mr-3 group-active:scale-90 transition-transform">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs tracking-tight uppercase">Kembali</span>
                </Button>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/40">
                    <div className="mb-6">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest mb-3">
                            {isGudang ? "Warehouse Material" : "New Material"}
                        </div>
                        <h1 className="text-2xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">Tambah Bahan</h1>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-2 italic leading-relaxed">Input spesifikasi bahan baku untuk katalog.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Image Upload Area */}
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                Foto Katalog
                            </label>
                            <div className="relative group w-full aspect-[4/3] rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer">
                                {imagePreview ? (
                                    <>
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[2px]">
                                            <Button 
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={(e) => { e.stopPropagation(); handleRemoveImage(); }}
                                                className="rounded-lg font-bold uppercase tracking-widest text-[9px] px-4 h-8 shadow-lg"
                                            >
                                                Ganti Foto
                                            </Button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center p-6 text-center space-y-3">
                                        <div className="w-12 h-12 rounded-xl bg-white shadow flex items-center justify-center text-slate-300">
                                            <ImagePlus className="w-5 h-5" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <span className="block text-[10px] font-black text-slate-900 uppercase">Upload Foto</span>
                                            <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest">Max 5MB</span>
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
                        </div>

                        {/* Text Inputs Area */}
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1">Nama Bahan</label>
                                <input 
                                    required
                                    type="text" 
                                    value={nama}
                                    onChange={(e) => setNama(e.target.value)}
                                    placeholder="Contoh: Milano Drifit"
                                    className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all placeholder:text-slate-350 shadow-sm"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1">Harga Satuan (Rp)</label>
                                <div className="relative">
                                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-extrabold italic">Rp</span>
                                    <input 
                                        required
                                        type="text" 
                                        value={formatThousands(harga)}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/[^0-9]/g, "");
                                            setHarga(val === "" ? "" : Number(val));
                                        }}
                                        placeholder="150.000"
                                        className="w-full h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all placeholder:text-slate-350 shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1">Status Ketersediaan</label>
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

                            {/* Modals & Bukti Nota Section */}
                            <div className="space-y-4 bg-orange-50/50 p-4 rounded-xl border border-orange-100/50 shadow-sm mt-2">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-orange-600 italic flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                                    Harga Modal & Bukti Nota
                               </h3>
                               
                               <div className="space-y-2">
                                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1">Upload Bukti Nota</label>
                                   <div className="relative group w-full aspect-square rounded-xl border-2 border-dashed border-slate-200 bg-white flex flex-col items-center justify-center overflow-hidden cursor-pointer">
                                       {buktiNotaPreview ? (
                                           <>
                                               <img src={buktiNotaPreview} alt="Preview Nota" className="w-full h-full object-cover" />
                                               <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[2px]">
                                                   <Button 
                                                       type="button"
                                                       variant="destructive"
                                                       size="sm"
                                                       onClick={(e) => { e.stopPropagation(); handleRemoveBuktiNota(); }}
                                                       className="rounded-lg font-bold uppercase tracking-widest text-[9px] px-4 h-8 shadow-lg"
                                                   >
                                                       Ganti Nota
                                                   </Button>
                                               </div>
                                           </>
                                       ) : buktiNota && buktiNotaType === 'application/pdf' ? (
                                            <>
                                                <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                                                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                                                        <span className="font-black text-sm">PDF</span>
                                                    </div>
                                                    <span className="block text-[9px] font-bold text-slate-600 truncate w-full px-2">{buktiNota.name}</span>
                                                </div>
                                                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[2px]">
                                                    <Button 
                                                        type="button"
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={(e) => { e.stopPropagation(); handleRemoveBuktiNota(); }}
                                                        className="rounded-lg font-bold uppercase tracking-widest text-[9px] px-4 h-8 shadow-lg"
                                                    >
                                                        Ganti Nota
                                                    </Button>
                                                </div>
                                            </>
                                       ) : (
                                           <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                                               <div className="w-10 h-10 rounded-xl bg-slate-50 shadow flex items-center justify-center text-slate-350">
                                                   <ImagePlus className="w-4 h-4" />
                                               </div>
                                               <div className="space-y-0.5">
                                                   <span className="block text-[9px] font-black text-slate-900 uppercase">Upload Nota</span>
                                                   <span className="block text-[7.5px] font-bold text-slate-400 uppercase tracking-widest">JPG/PNG/PDF Max 5MB</span>
                                               </div>
                                           </div>
                                       )}
                                       <input 
                                           required
                                           type="file" 
                                           accept=".jpg,.jpeg,.png,.pdf"
                                           onChange={handleBuktiNotaChange}
                                           className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                       />
                                   </div>
                               </div>

                               <div className="space-y-2">
                                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1">Total Harga Beli / Modal (Rp)</label>
                                   <div className="relative">
                                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-extrabold italic">Rp</span>
                                       <input 
                                           required
                                           type="text" 
                                           value={formatThousands(hargaBeli)}
                                           onChange={(e) => {
                                               const val = e.target.value.replace(/[^0-9]/g, "");
                                               setHargaBeli(val === "" ? "" : Number(val));
                                           }}
                                           placeholder="100.000"
                                           className="w-full h-12 pl-9 pr-4 bg-white border border-slate-200 rounded-xl text-sm font-black text-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-400 transition-all shadow-sm"
                                       />
                                   </div>
                               </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic ml-1">Deskripsi Bahan</label>
                                <textarea 
                                    value={deskripsi}
                                    onChange={(e) => setDeskripsi(e.target.value)}
                                    placeholder="Karakteristik bahan..."
                                    className="w-full min-h-[100px] p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-650 resize-none focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 focus:bg-white transition-all placeholder:text-slate-350 leading-relaxed shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 pt-4 border-t border-slate-50">
                            <Button 
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-11 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl font-bold uppercase tracking-widest text-[10px] shadow transition-all active:scale-95 flex items-center justify-center group"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" /> 
                                        Simpan Bahan
                                    </>
                                )}
                            </Button>
                            <Button 
                                type="button"
                                variant="outline"
                                onClick={() => navigate(backPath)}
                                className="w-full h-11 border-slate-200 hover:bg-slate-50 text-slate-500 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all"
                            >
                                <X className="w-4 h-4 mr-2" /> Batal
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
