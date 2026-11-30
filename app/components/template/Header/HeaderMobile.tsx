import { Link, useLocation, useNavigate } from "react-router";
import { ShoppingCart, Menu, Search, Heart, X, Home, Shirt, Compass, HelpCircle, PhoneCall, ChevronRight, LogIn, ExternalLink, Sun, Moon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { useState, useEffect } from "react";
import { useCart } from "~/context/CartContext";
import { useAuth, getDashboardPathForRole } from "~/context/AuthContext";
import { useWishlist } from "~/hooks/useWishlist";
import { useTheme } from "~/hooks/useTheme";

export default function HeaderMobile() {
    const { totalCount, cart, subtotal } = useCart();
    const { user, isAuthenticated } = useAuth();
    const { items: wishlist, removeItem: removeWishlistItem, wishlistCount } = useWishlist();
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const formatRupiah = (number: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
    };

    // Close drawers when route changes
    useEffect(() => {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
        setIsWishlistOpen(false);
        setIsCartOpen(false);
    }, [location.pathname]);

    // Prevent background scrolling when drawer/modal is open
    useEffect(() => {
        if (isMenuOpen || isSearchOpen || isWishlistOpen || isCartOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMenuOpen, isSearchOpen, isWishlistOpen, isCartOpen]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/category?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsSearchOpen(false);
            setSearchQuery("");
        }
    };

    const navItems = [
        { label: "Beranda", href: "/", icon: Home },
        { label: "Koleksi Jersey", href: "/category", icon: Shirt },
        { label: "Lacak Pesanan", href: "/tracking", icon: Compass },
        { label: "Visi & Misi", href: "/visi-misi", icon: Compass },
        { label: "Bantuan & FAQ", href: "/faq", icon: HelpCircle },
        { label: "Hubungi Kami", href: "/contact", icon: PhoneCall },
    ];

    return (
        <>
            {/* App-Style 2-Row Mobile Header */}
            <header className="w-full bg-[#0A0812] border-b border-white/10 font-sans">
                {/* Row 1: Brand + Theme + Wishlist + Cart + Masuk/Akun + Menu */}
                <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-2">
                    <Link to="/" className="flex items-center gap-2 shrink-0">
                        <div
                            data-logo-box="true"
                            className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 p-1.5 flex items-center justify-center shrink-0"
                        >
                            <img
                                src="/images/FCSV.png"
                                alt="FCSV"
                                className="h-full w-auto object-contain"
                            />
                        </div>
                        <span className="text-lg font-black text-white tracking-tight uppercase leading-none">
                            FCSV
                        </span>
                    </Link>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
                            title={isDark ? "Mode Terang" : "Mode Gelap"}
                            onClick={toggleTheme}
                            className="w-9 h-9 flex items-center justify-center text-slate-200 hover:bg-white/10 rounded-full transition-colors active:scale-95 cursor-pointer"
                        >
                            {isDark ? (
                                <Sun className="w-4 h-4 text-[#B4F000]" />
                            ) : (
                                <Moon className="w-4 h-4 text-slate-700" />
                            )}
                        </button>

                        <button
                            type="button"
                            aria-label="Wishlist"
                            onClick={() => setIsWishlistOpen(true)}
                            className="w-9 h-9 flex items-center justify-center text-slate-200 hover:bg-white/10 rounded-full transition-colors relative active:scale-95 cursor-pointer"
                        >
                            <Heart className={cn("w-5 h-5 transition-colors", wishlist.length > 0 && "text-rose-400 fill-rose-400")} />
                            {wishlist.length > 0 && (
                                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-black">
                                    {wishlist.length}
                                </span>
                            )}
                        </button>

                        <button
                            type="button"
                            aria-label="Keranjang Belanja"
                            onClick={() => setIsCartOpen(true)}
                            className="w-9 h-9 flex items-center justify-center text-slate-200 hover:bg-white/10 rounded-full transition-colors relative active:scale-95 cursor-pointer"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {totalCount > 0 && (
                                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#B4F000] text-slate-950 rounded-full flex items-center justify-center text-[9px] font-black">
                                    {totalCount}
                                </span>
                            )}
                        </button>

                        {isAuthenticated && user ? (
                            <Link
                                to={getDashboardPathForRole(user.role)}
                                className="h-8 px-3 rounded-full bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1 max-w-[88px]"
                            >
                                <User className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{user.username || "Akun"}</span>
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                className="h-8 px-3.5 rounded-full bg-[#B4F000] text-slate-950 text-xs font-extrabold inline-flex items-center justify-center"
                            >
                                Masuk
                            </Link>
                        )}

                        <button
                            type="button"
                            aria-label="Buka Menu Navigasi"
                            onClick={() => setIsMenuOpen(true)}
                            className="w-9 h-9 flex items-center justify-center text-slate-200 hover:bg-white/10 rounded-full transition-colors active:scale-95 cursor-pointer"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Row 2: Always-Visible Rounded Pill Search Bar */}
                <div className="px-4 pb-3">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex items-center w-full h-10 bg-[#161224] border border-white/15 rounded-full px-3.5 gap-2 focus-within:border-[#B4F000] transition-colors"
                    >
                        <Search className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            aria-label="Cari bahan atau model jersey"
                            placeholder='Cari bahan, misal "Dryfit"...'
                            className="flex-1 min-w-0 bg-transparent text-white placeholder-slate-400 text-xs font-medium focus:outline-none"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Hapus pencarian"
                                className="text-slate-400 hover:text-white p-0.5 cursor-pointer"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </form>
                </div>
            </header>

            {/* Slide-over Mobile Navigation Drawer */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[100] flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
                        onClick={() => setIsMenuOpen(false)}
                    />

                    {/* Drawer Content */}
                    <div className="relative w-[85vw] max-w-[320px] bg-[#120E1E] border-r border-white/10 h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-left duration-300 text-white">
                        {/* Drawer Header */}
                        <div>
                            <div className="p-4 border-b border-white/10 flex items-center justify-between">
                                <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2.5">
                                    <div
                                        data-logo-box="true"
                                        className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 p-1.5 flex items-center justify-center"
                                    >
                                        <img src="/images/FCSV.png" alt="FCSV" className="h-5 w-auto object-contain" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-base font-black text-white uppercase tracking-tight leading-none">FCSV</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Apparel Indonesia</span>
                                    </div>
                                </Link>
                                <button
                                    type="button"
                                    aria-label="Tutup Menu"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="w-9 h-9 flex items-center justify-center text-slate-300 hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* User Profile Card */}
                            <div className="p-4 bg-[#0A0812]/60 border-b border-white/10">
                                {isAuthenticated && user ? (
                                    <Link
                                        to={getDashboardPathForRole(user.role)}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl border border-white/10"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className="w-9 h-9 rounded-full bg-[#B4F000] text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                                                {user.username?.charAt(0).toUpperCase() || "U"}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-bold text-white truncate">{user.username}</p>
                                                <p className="text-xs text-slate-400 capitalize">{user.role || "Pelanggan"}</p>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    </Link>
                                ) : (
                                    <Link
                                        to="/login"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#B4F000] text-slate-950 rounded-xl text-sm font-extrabold active:scale-95 transition-all"
                                    >
                                        <LogIn className="w-4 h-4" />
                                        <span>Masuk / Daftar Akun</span>
                                    </Link>
                                )}
                            </div>

                            {/* Navigation List */}
                            <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-280px)]">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = location.pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            to={item.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className={cn(
                                                "w-full min-h-[46px] px-3.5 rounded-xl flex items-center justify-between text-sm font-bold transition-all cursor-pointer",
                                                isActive
                                                    ? "bg-[#B4F000]/15 text-[#B4F000] font-extrabold border border-[#B4F000]/30"
                                                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-[#B4F000]" : "text-slate-400")} />
                                                <span>{item.label}</span>
                                            </div>
                                            {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#B4F000]" />}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Drawer Bottom Actions */}
                        <div className="p-4 border-t border-white/10 bg-[#0A0812]/60 space-y-2.5">
                            <button
                                type="button"
                                onClick={toggleTheme}
                                className="w-full min-h-[44px] px-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-200 flex items-center justify-between gap-2 cursor-pointer"
                            >
                                <span className="inline-flex items-center gap-2">
                                    {isDark ? (
                                        <Sun className="w-4 h-4 text-[#B4F000]" />
                                    ) : (
                                        <Moon className="w-4 h-4 text-slate-700" />
                                    )}
                                    <span>Mode Tampilan</span>
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-[#B4F000]/15 text-[#B4F000] text-[11px] font-extrabold">
                                    {isDark ? "Gelap" : "Terang"}
                                </span>
                            </button>

                            <Link
                                to="/customer/custom-jersey"
                                onClick={() => setIsMenuOpen(false)}
                                className="w-full h-11 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
                            >
                                <Shirt className="w-4 h-4" />
                                <span>Pesan Custom Jersey</span>
                            </Link>

                            <a
                                href="https://wa.me/6285892720034?text=Halo%20FCSV,%20saya%20ingin%20konsultasi%20jersey"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full h-10 bg-white/5 border border-white/15 hover:bg-white/10 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
                            >
                                <ExternalLink className="w-3.5 h-3.5 text-[#B4F000]" />
                                <span>Chat WhatsApp Admin</span>
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Search Overlay */}
            {isSearchOpen && (
                <div className="fixed inset-0 z-[100] bg-[#0A0812] text-white flex flex-col animate-in fade-in duration-200">
                    <div className="p-4 border-b border-white/10 flex items-center gap-3">
                        <form onSubmit={handleSearchSubmit} className="flex-1 relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                autoFocus
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari bahan atau model jersey..."
                                className="w-full pl-10 pr-4 py-2.5 bg-[#120E1E] border border-white/15 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#B4F000]/30 focus:border-[#B4F000] text-white placeholder:text-slate-400"
                            />
                        </form>
                        <button
                            type="button"
                            onClick={() => setIsSearchOpen(false)}
                            className="text-sm font-bold text-slate-300 hover:text-white px-2 py-2"
                        >
                            Batal
                        </button>
                    </div>

                    <div className="p-4 space-y-4">
                        <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                            Pencarian Populer
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {["Dri-Fit Premium", "Polyester Cool-Tech", "Hyper Mesh", "Koleksi Jersey"].map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => {
                                        navigate(`/category?q=${encodeURIComponent(tag)}`);
                                        setIsSearchOpen(false);
                                    }}
                                    className="px-3.5 py-2 bg-[#120E1E] border border-white/10 hover:border-[#B4F000]/50 rounded-xl text-xs font-semibold text-slate-200 transition-colors"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Wishlist Modal */}
            {isWishlistOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200" onClick={() => setIsWishlistOpen(false)}>
                    <div
                        className="w-full sm:max-w-md bg-[#120E1E] border-t sm:border border-white/15 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-5 py-4 border-b border-white/10 flex justify-between items-center bg-[#0A0812] text-white">
                            <span className="text-sm font-bold uppercase tracking-wider">Wishlist ({wishlistCount})</span>
                            <button onClick={() => setIsWishlistOpen(false)} className="text-slate-300 hover:text-white p-1" aria-label="Tutup Wishlist">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-4 overflow-y-auto divide-y divide-white/10 flex-1">
                            {wishlist.length > 0 ? (
                                wishlist.map((item) => {
                                    const displayTitle = item.name || (item as any).title || "Produk Jersey";
                                    return (
                                        <div key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                                            <Link
                                                to={`/product/${item.id}`}
                                                onClick={() => setIsWishlistOpen(false)}
                                                className="flex items-center gap-3 flex-1 min-w-0"
                                            >
                                                <div className="w-14 h-14 rounded-xl bg-[#0B0814] p-0.5 overflow-hidden shrink-0 border border-white/10 flex items-center justify-center">
                                                    <img src={item.image} alt={displayTitle} className="w-full h-full object-contain" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-white text-sm font-bold truncate leading-tight">{displayTitle}</div>
                                                    <div className="text-slate-400 text-xs font-medium mt-0.5">Lihat detail bahan</div>
                                                </div>
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeWishlistItem(item.id);
                                                }}
                                                className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-rose-400 rounded-lg transition-colors cursor-pointer shrink-0"
                                                title="Hapus dari Wishlist"
                                                aria-label="Hapus dari Wishlist"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="py-12 text-center text-slate-400 text-sm">Wishlist Anda masih kosong</div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Cart Modal */}
            {isCartOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200" onClick={() => setIsCartOpen(false)}>
                    <div
                        className="w-full sm:max-w-md bg-[#120E1E] border-t sm:border border-white/15 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-5 py-4 border-b border-white/10 flex justify-between items-center bg-[#0A0812] text-white">
                            <div className="flex items-center gap-2">
                                <ShoppingCart className="w-4 h-4 text-[#B4F000]" />
                                <span className="text-sm font-bold uppercase tracking-wider">Keranjang ({totalCount})</span>
                            </div>
                            <button onClick={() => setIsCartOpen(false)} className="text-slate-300 hover:text-white p-1">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-4 overflow-y-auto divide-y divide-white/10 flex-1">
                            {cart.length > 0 ? (
                                cart.map((item) => (
                                    <div key={item.product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                                        <div className="w-14 h-14 rounded-xl bg-[#0B0814] p-0.5 overflow-hidden shrink-0 border border-white/10 flex items-center justify-center">
                                            <img src={item.product.image} alt={item.product.title} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-white text-sm font-bold truncate leading-tight">{item.product.title}</div>
                                            <div className="text-slate-400 text-xs font-medium mt-0.5">
                                                {item.quantity} x {formatRupiah(item.product.price)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-12 text-center text-slate-400 text-sm">Keranjang Anda masih kosong</div>
                            )}
                        </div>
                        {cart.length > 0 && (
                            <div className="p-4 bg-[#0A0812] border-t border-white/10 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Subtotal</span>
                                    <span className="font-black text-[#B4F000] text-base">{formatRupiah(subtotal)}</span>
                                </div>
                                <Link to="/customer/custom-jersey" onClick={() => setIsCartOpen(false)}>
                                    <Button className="w-full h-11 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold rounded-xl cursor-pointer">
                                        PROSES PEMESANAN
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
