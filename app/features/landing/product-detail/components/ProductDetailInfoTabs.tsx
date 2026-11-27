import { Check, Truck, ShieldCheck, RotateCcw, Shirt, Layers } from "lucide-react";
import type { ProductDetailData, ProductDetailTabType } from "~/types/productDetail";
import { cn } from "~/lib/utils";

interface ProductDetailInfoTabsProps {
  activeTab: ProductDetailTabType;
  setActiveTab: (tab: ProductDetailTabType) => void;
  product: ProductDetailData;
  variant?: "desktop" | "mobile";
}

export function ProductDetailInfoTabs({
  activeTab,
  setActiveTab,
  product,
  variant = "desktop",
}: ProductDetailInfoTabsProps) {
  const isMobile = variant === "mobile";

  const tabs: { id: ProductDetailTabType; label: string }[] = [
    { id: "description", label: "Deskripsi" },
    { id: "specifications", label: "Spesifikasi" },
    { id: "care", label: "Perawatan" },
    { id: "guarantee", label: "Garansi" },
  ];

  const desktopLabels: Record<ProductDetailTabType, string> = {
    description: "Deskripsi Lengkap",
    specifications: "Spesifikasi Kain",
    care: "Perawatan & Sablon",
    guarantee: "Garansi & Ekspedisi",
  };

  return (
    <div
      className={cn(
        "border-t space-y-5",
        isMobile
          ? "mt-6 border-white/10 pt-5"
          : "mt-10 border-zinc-200 pt-8 space-y-6",
      )}
    >
      <div
        className={cn(
          "flex items-center border-b pb-2.5 overflow-x-auto no-scrollbar",
          isMobile
            ? "justify-start gap-2 border-white/10"
            : "justify-start sm:justify-center gap-4 sm:gap-8 border-zinc-200 pb-3",
        )}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "min-h-[40px] whitespace-nowrap cursor-pointer transition-colors",
                isMobile
                  ? cn(
                      "px-3 rounded-lg text-xs font-bold border",
                      isActive
                        ? "bg-[#B4F000] text-slate-950 border-[#B4F000]"
                        : "bg-[#0B0B0F] text-slate-300 border-white/10",
                    )
                  : cn(
                      "min-h-[44px] px-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider pb-3 -mb-3 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B14]",
                      isActive
                        ? "border-[#B83B14] text-[#B83B14]"
                        : "border-transparent text-zinc-600 hover:text-zinc-900",
                    ),
              )}
            >
              {isMobile ? tab.label : desktopLabels[tab.id]}
            </button>
          );
        })}
      </div>

      {activeTab === "description" && (
        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-12 py-1 text-xs",
            isMobile ? "gap-5 text-slate-300" : "gap-8 py-2 text-zinc-600",
          )}
        >
          <div className="lg:col-span-6 space-y-3">
            <h3
              className={cn(
                "font-extrabold text-sm",
                isMobile ? "text-white" : "text-zinc-900",
              )}
            >
              Karakteristik &amp; Keunggulan Bahan
            </h3>
            <p className="leading-relaxed">{product.description}</p>
            <p className="leading-relaxed">
              Diproduksi khusus untuk kebutuhan jersey olahraga tim dan komunitas. Memiliki sirkulasi udara mikro yang menjaga suhu tubuh tetap sejuk saat beraktivitas dengan intensitas tinggi di lapangan.
            </p>
          </div>

          <div
            className={cn(
              "lg:col-span-3 space-y-3",
              isMobile
                ? "pt-4 border-t border-white/10"
                : "lg:border-l lg:border-zinc-200 lg:pl-6",
            )}
          >
            <h3
              className={cn(
                "font-extrabold text-sm flex items-center gap-1.5",
                isMobile ? "text-white" : "text-zinc-900",
              )}
            >
              <Layers
                className={cn(
                  "size-4",
                  isMobile ? "text-[#B4F000]" : "text-[#B83B14]",
                )}
              />
              <span>Karakteristik Kain</span>
            </h3>
            <ul className="space-y-2.5">
              {product.features.map((featItem, idx) => (
                <li
                  key={idx}
                  className={cn(
                    "flex items-start gap-2.5 text-xs font-medium",
                    isMobile ? "text-slate-200" : "text-zinc-700",
                  )}
                >
                  <div
                    className={cn(
                      "size-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5",
                      isMobile
                        ? "bg-[#0B0B0F] border-white/10"
                        : "size-6 bg-orange-50 border-orange-200",
                    )}
                  >
                    <Check
                      className={cn(
                        "size-3",
                        isMobile ? "text-[#B4F000]" : "size-3.5 text-[#B83B14]",
                      )}
                    />
                  </div>
                  <span className="leading-relaxed">{featItem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={cn(
              "lg:col-span-3 space-y-3",
              isMobile
                ? "pt-4 border-t border-white/10"
                : "lg:border-l lg:border-zinc-200 lg:pl-6",
            )}
          >
            <h3
              className={cn(
                "font-extrabold text-sm flex items-center gap-1.5",
                isMobile ? "text-white" : "text-zinc-900",
              )}
            >
              <Truck
                className={cn(
                  "size-4",
                  isMobile ? "text-[#B4F000]" : "text-[#B83B14]",
                )}
              />
              <span>Info Distribusi</span>
            </h3>
            <div className="space-y-2.5 text-xs">
              <div>
                <span
                  className={cn(
                    "font-bold block",
                    isMobile ? "text-white" : "text-zinc-800",
                  )}
                >
                  Jasa Ekspedisi:
                </span>
                <span className={isMobile ? "text-slate-400" : "text-zinc-600"}>
                  {product.shippingWarranty?.courier ||
                    "J&T Cargo, SiCepat, JNE"}
                </span>
              </div>
              <div>
                <span
                  className={cn(
                    "font-bold block",
                    isMobile ? "text-white" : "text-zinc-800",
                  )}
                >
                  Estimasi Sampai:
                </span>
                <span className={isMobile ? "text-slate-400" : "text-zinc-600"}>
                  {product.shippingWarranty?.deliveryTime ||
                    "1-3 hari kerja untuk seluruh wilayah Indonesia"}
                </span>
              </div>
              <div>
                <span
                  className={cn(
                    "font-bold block",
                    isMobile ? "text-white" : "text-zinc-800",
                  )}
                >
                  Jaminan Keaslian:
                </span>
                <span className={isMobile ? "text-slate-400" : "text-zinc-600"}>
                  {product.shippingWarranty?.guarantee ||
                    "100% Bahan Resmi Standar FCSV Sportswear"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "specifications" && (
        <div className="py-1 space-y-3">
          <h3
            className={cn(
              "font-extrabold text-sm",
              isMobile ? "text-white" : "text-zinc-900",
            )}
          >
            Tabel Spesifikasi Teknis Kain
          </h3>
          <div
            className={cn(
              "overflow-x-auto rounded-xl border",
              isMobile ? "border-white/10" : "border-zinc-200",
            )}
          >
            <table className="w-full text-xs text-left">
              <tbody
                className={cn(
                  "divide-y",
                  isMobile ? "divide-white/10" : "divide-zinc-200",
                )}
              >
                {Object.entries(product.specs).map(([label, value], idx) => (
                  <tr
                    key={idx}
                    className={
                      isMobile
                        ? idx % 2 === 0
                          ? "bg-[#0B0B0F]"
                          : "bg-[#14141B]"
                        : idx % 2 === 0
                          ? "bg-zinc-50/60"
                          : "bg-white"
                    }
                  >
                    <td
                      className={cn(
                        "py-2.5 px-3.5 font-bold w-2/5 border-r",
                        isMobile
                          ? "text-white border-white/10"
                          : "py-3 px-4 w-1/3 text-zinc-800 border-zinc-200",
                      )}
                    >
                      {label}
                    </td>
                    <td
                      className={cn(
                        "py-2.5 px-3.5 font-medium",
                        isMobile
                          ? "text-slate-300"
                          : "py-3 px-4 text-zinc-600",
                      )}
                    >
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "care" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-1 text-xs">
          <div
            className={cn(
              "p-4 rounded-xl border space-y-2.5",
              isMobile
                ? "bg-[#0B0B0F] border-white/10"
                : "p-5 rounded-2xl bg-zinc-50 border-zinc-200",
            )}
          >
            <h4
              className={cn(
                "font-bold text-sm flex items-center gap-2",
                isMobile ? "text-white" : "text-zinc-900",
              )}
            >
              <Shirt
                className={cn(
                  "size-4",
                  isMobile ? "text-[#B4F000]" : "text-[#B83B14]",
                )}
              />
              <span>Petunjuk Sablon Jersey</span>
            </h4>
            <ul
              className={cn(
                "space-y-2 list-disc list-inside leading-relaxed",
                isMobile ? "text-slate-300" : "text-zinc-600",
              )}
            >
              <li>
                Mendukung teknik sablon Sublimasi Full Print pada suhu 190-205 derajat Celcius (30-40 detik).
              </li>
              <li>
                Kompatibel dengan Polyflex PU Korea dan DTF (Direct Transfer Film) kualitas tinggi.
              </li>
              <li>
                Hasil cetak warna menyatu kuat ke dalam serat pori kain tanpa mengeras atau pecah.
              </li>
            </ul>
          </div>

          <div
            className={cn(
              "p-4 rounded-xl border space-y-2.5",
              isMobile
                ? "bg-[#0B0B0F] border-white/10"
                : "p-5 rounded-2xl bg-zinc-50 border-zinc-200",
            )}
          >
            <h4
              className={cn(
                "font-bold text-sm flex items-center gap-2",
                isMobile ? "text-white" : "text-zinc-900",
              )}
            >
              <RotateCcw
                className={cn(
                  "size-4",
                  isMobile ? "text-[#B4F000]" : "text-[#B83B14]",
                )}
              />
              <span>Cara Pencucian &amp; Perawatan</span>
            </h4>
            <ul
              className={cn(
                "space-y-2 list-disc list-inside leading-relaxed",
                isMobile ? "text-slate-300" : "text-zinc-600",
              )}
            >
              <li>
                Cuci menggunakan air biasa (suhu ruang) dengan detergen cair lembut.
              </li>
              <li>
                Hindari penggunaan pemutih pakaian berkonsentrasi klorin tinggi.
              </li>
              <li>
                Jemur di tempat teduh dengan membalik bagian dalam baju ke luar.
              </li>
              <li>
                Setrika pada suhu sedang (khusus bagian sablon, lapisi dengan kain pelindung).
              </li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === "guarantee" && (
        <div
          className={cn(
            "rounded-xl border space-y-4 text-xs",
            isMobile
              ? "p-4 bg-[#0B0B0F] border-white/10"
              : "p-6 rounded-2xl bg-white border-zinc-200",
          )}
        >
          <div
            className={cn(
              "flex items-start gap-3 p-3.5 rounded-xl border",
              isMobile
                ? "bg-[#14141B] border-white/10 text-white"
                : "items-center p-4 text-emerald-700 bg-emerald-50 border-emerald-200",
            )}
          >
            <ShieldCheck
              className={cn(
                "size-5 shrink-0 mt-0.5",
                isMobile ? "text-[#B4F000]" : "size-6 mt-0",
              )}
            />
            <div>
              <p className="font-bold text-sm">Garansi Mutu FCSV Apparel</p>
              <p
                className={cn(
                  "mt-0.5 leading-relaxed",
                  isMobile ? "text-slate-400" : "text-emerald-800",
                )}
              >
                Semua produk kain dan jahitan telah melalui proses kendali mutu (quality control) sebelum dikirim.
              </p>
            </div>
          </div>

          <div
            className={cn(
              "space-y-2 leading-relaxed",
              isMobile ? "text-slate-300" : "text-zinc-600",
            )}
          >
            <p
              className={cn(
                "font-bold",
                isMobile ? "text-white" : "text-zinc-800",
              )}
            >
              Ketentuan Retur &amp; Garansi:
            </p>
            <ol className="list-decimal list-inside space-y-1.5 pl-1">
              <li>
                Pengajuan komplain dapat dilakukan maksimal 3 hari setelah barang diterima dengan melampirkan video unboxing.
              </li>
              <li>
                Garansi penggantian bahan kain berlaku jika terdapat cacat tenun, noda pabrik, atau selisih kuantitas.
              </li>
              <li>
                Untuk pemesanan seragam tim partai besar, tim customer care kami siap membantu koordinasi pengiriman armada kargo.
              </li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
