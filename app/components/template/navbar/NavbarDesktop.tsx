import { ChevronDown, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router";
import { cn } from "~/lib/utils";
import { adminApi } from "~/api/admin";
import { UPLOADS_URL } from "~/api/client";
import { useState, useEffect } from "react";

const MAX_POPUP_ITEMS = 5;

export function NavbarDesktop() {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;
    const [materials, setMaterials] = useState<any[]>([]);

    useEffect(() => {
        adminApi.getBahanBaju().then(res => {
            if (res.status === "success" && Array.isArray(res.data)) {
                setMaterials(res.data);
            }
        }).catch(console.error);
    }, [location.pathname]);

    const displayedMaterials = materials.slice(0, MAX_POPUP_ITEMS);
    const remainingCount = Math.max(0, materials.length - MAX_POPUP_ITEMS);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/category", label: "Koleksi Jersey", hasDropdown: true },
        { href: "/visi-misi", label: "Visi & Misi" },
        { href: "/tracking", label: "Lacak Pesanan" },
        { href: "/faq", label: "Bantuan & FAQ" },
        { href: "/contact", label: "Hubungi Kami" },
    ];

    return (
        <nav className="w-full h-14 bg-[#0D0A18] border-b border-white/10 flex items-center justify-center font-sans z-50 relative">
            <nav className="w-full h-14 bg-[#0D0A18] border-b border-white/10 flex items-center justify-center font-sans z-40 relative">
                <div className="w-full px-6 lg:px-10 flex items-center justify-center gap-8 lg:gap-10 h-full">
                    {navLinks.map((link) => (
                        <div key={link.href} className="relative group/nav h-full flex items-center">
                            <Link
                                to={link.href}
                                className={cn(
                                    "relative h-full flex items-center gap-1.5 text-[15px] font-bold tracking-wide transition-colors hover:text-[#B4F000] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded",
                                    "relative h-full flex items-center gap-1.5 text-base font-bold tracking-wide transition-colors hover:text-[#B4F000] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded",
                                    isActive(link.href) ? "text-[#B4F000]" : "text-slate-100"
                                )}
                            >
                                <span>{link.label}</span>
                                {link.hasDropdown && (
                                    <ChevronDown className={cn(
                                        "w-4 h-4 transition-transform group-hover/nav:rotate-180",
                                        isActive(link.href) ? "text-[#B4F000]" : "text-slate-400"
                                    )} />
                                )}
                                {isActive(link.href) && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B4F000] rounded-full"
                                    />
                                )}
                            </Link>

                            {link.hasDropdown && (
                                <div className="absolute left-1/2 -translate-x-1/2 top-[100%] hidden group-hover/nav:block bg-[#151124] shadow-2xl border border-white/15 rounded-2xl p-4 min-w-[300px] z-50">
                                    <div className="flex flex-col gap-1">
                                        <div className="px-2.5 py-1.5 border-b border-white/10 mb-1">
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider leading-none">
                                                Bahan Baku Pilihan
                                            </span>
                                        </div>
                                        {displayedMaterials.length > 0 ? (
                                            <>
                                                {displayedMaterials.map((m) => (
                                                    <Link
                                                        key={m.id}
                                                        to={`/product/${m.uuid || m.id}`}
                                                        className="flex items-center gap-3 p-2 min-h-[44px] rounded-xl hover:bg-white/5 transition-colors text-slate-200 hover:text-[#B4F000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                                    >
                                                        <div className="w-10 h-10 rounded-lg bg-[#0B0814] overflow-hidden shrink-0 border border-white/10 flex items-center justify-center p-0.5">
                                                            <img
                                                                src={m.imageUrl ? `${UPLOADS_URL}${m.imageUrl}` : "/images/jersey_hero.webp"}
                                                                alt={m.nama}
                                                                className="w-full h-full object-contain"
                                                            />
                                                        </div>
                                                        <div className="flex flex-col min-w-0 flex-1">
                                                            <span className="text-sm font-bold truncate leading-tight text-white">
                                                                {m.nama}
                                                            </span>
                                                            <span className="text-xs font-medium text-slate-400 leading-none mt-1">
                                                                Status: {m.status || "Tersedia"}
                                                            </span>
                                                        </div>
                                                    </Link>
                                                ))}

                                                <Link
                                                    to="/category"
                                                    className="mt-1 pt-2.5 px-2.5 min-h-[44px] border-t border-white/10 flex items-center justify-between text-sm font-bold text-[#B4F000] hover:text-white transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                                                >
                                                    <span>
                                                        {remainingCount > 0
                                                            ? `Lihat Semua (+${remainingCount} Lainnya)`
                                                            : "Lihat Semua Koleksi"}
                                                    </span>
                                                    <ArrowRight className="w-4 h-4 shrink-0" />
                                                </Link>
                                            </>
                                        ) : (
                                            <div className="text-sm text-slate-400 font-medium p-4 text-center">
                                                Belum ada produk katalog dari Admin
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </nav>
            );
}
