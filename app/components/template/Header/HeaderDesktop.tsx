import { Link, useNavigate } from "react-router";
import { Search, Heart, User, ShoppingCart, X, Sun, Moon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "~/components/ui/button";
import { useCart } from "~/context/CartContext";
import { useAuth, getDashboardPathForRole } from "~/context/AuthContext";
import { useWishlist } from "~/hooks/useWishlist";
import { useTheme } from "~/hooks/useTheme";
import { cn, formatRupiah } from "~/lib/utils";

export default function HeaderDesktop() {
    const navigate = useNavigate();
    const { totalCount, cart, subtotal } = useCart();
    const { user, isAuthenticated } = useAuth();
    const { items: wishlist, removeItem: removeWishlistItem, wishlistCount } = useWishlist();
    const { isDark, toggleTheme } = useTheme();
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [headerSearch, setHeaderSearch] = useState("");
    const wishlistRef = useRef<HTMLDivElement>(null);
    const cartRef = useRef<HTMLDivElement>(null);

    const accountHref =
        isAuthenticated && user ? getDashboardPathForRole(user.role) : "/login";

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wishlistRef.current && !wishlistRef.current.contains(event.target as Node)) {
                setIsWishlistOpen(false);
            }
            if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
                setIsCartOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = headerSearch.trim();
        if (trimmed) {
            navigate(`/category?q=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/category");
        }
    };

    return (
            <header className="relative z-[60] w-full h-20 bg-[#0A0812] border-b border-white/10 flex items-center justify-between px-6 lg:px-10 font-sans">
                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] rounded-xl">
                    <div
                        data-logo-box="true"
                        className="bg-white/5 border border-white/10 p-2 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                    >
                        <img src="/images/FCSV.png" alt="FCSV Apparel Indonesia" className="h-8 w-auto" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-white text-xl font-black leading-none tracking-tight">FCSV</span>
                        <span className="text-slate-300 text-xs font-bold tracking-[0.18em] uppercase mt-1">Apparel Indonesia</span>
                    </div>
                </Link>

                {/* Search Section */}
                <form onSubmit={handleSearchSubmit} className="flex-1 max-w-[34rem] px-8">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="w-4 h-4 text-slate-400 group-focus-within:text-[#B4F000] transition-colors" />
                        </div>
                        <input
                            type="search"
                            value={headerSearch}
                            onChange={(e) => setHeaderSearch(e.target.value)}
                            aria-label="Cari desain jersey impianmu"
                            placeholder="Cari desain jersey impianmu..."
                            className="w-full h-11 pl-11 pr-4 bg-[#161224] border border-white/10 rounded-full text-[15px] font-medium text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B4F000]/40 focus:border-[#B4F000]/60 transition-all"
                        />
                    </div>
                </form>

                {/* Icons Section */}
                <div className="flex items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
                        title={isDark ? "Mode Terang" : "Mode Gelap"}
                        className="p-3 rounded-full transition-colors hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]"
                    >
                        {isDark ? (
                            <Sun className="w-5 h-5 text-[#B4F000]" />
                        ) : (
                            <Moon className="w-5 h-5" />
                        )}
                    </button>

                    {/* Wishlist */}
                    <div ref={wishlistRef} className="relative">
                        <button
                            type="button"
                            onClick={() => setIsWishlistOpen(!isWishlistOpen)}
                            className={cn(
                                "p-3 rounded-full transition-colors hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                isWishlistOpen ? "bg-white/10 text-rose-400" : "text-slate-300 hover:text-white"
                            )}
                            aria-label="Wishlist Favorit"
                        >
                            <Heart className={cn("w-5 h-5", isWishlistOpen && "fill-current")} />
                            {wishlistCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                                    {wishlistCount}
                                </span>
                            )}
                        </button>

                        {isWishlistOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-96 bg-[#151124] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-[70]">
                                        <div className="px-4 py-3.5 bg-white/5 border-b border-white/10 flex justify-between items-center">
                                            <span className="text-white text-sm font-bold uppercase tracking-wider">Wishlist ({wishlistCount})</span>
                                            <span className="text-xs font-bold text-[#B4F000]">PRODUK FAVORIT</span>
                                        </div>
                                        <div className="max-h-80 overflow-y-auto">
                                            {wishlist.length > 0 ? (
                                                wishlist.map((item) => {
                                                    const displayTitle = item.name || (item as any).title || "Produk Jersey";
                                                    return (
                                                            <div key={item.id} className="flex items-center justify-between gap-3 p-3.5 hover:bg-white/5 transition-colors border-b border-white/5 last:border-none group">
                                                                <Link
                                                                    to={`/product/${item.id}`}
                                                                    onClick={() => setIsWishlistOpen(false)}
                                                                    className="flex items-center gap-3 flex-1 min-w-0"
                                                                >
                                                                        <div className="w-12 h-12 rounded-lg bg-[#0B0814] p-0.5 overflow-hidden shrink-0 border border-white/10 flex items-center justify-center">
                                                                            <img src={item.image} alt={displayTitle} className="w-full h-full object-contain" />
                                                                        </div>
                                                                        <div className="flex-1 min-w-0">
                                                                            <div className="text-white text-sm font-bold truncate leading-tight group-hover:text-[#B4F000] transition-colors">{displayTitle}</div>
                                                                            <div className="text-slate-400 text-xs font-medium mt-1">Lihat detail bahan</div>
                                                                        </div>
                                                                </Link>
                                                                <button
                                                                    type="button"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        removeWishlistItem(item.id);
                                                                    }}
                                                                    className="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                                                                    title="Hapus dari Wishlist"
                                                                    aria-label="Hapus dari Wishlist"
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                            );
                                    })
                                                            ) : (
                                                            <div className="p-8 text-center text-slate-400 text-sm italic">Belum ada item favorit</div>
                                )}
                                                        </div>
                        </div>
                    )}
                                    </div>

                                    {/* User Account / Login */}
                                    <Link
                                        to={accountHref}
                                        title={isAuthenticated && user ? `Dashboard ${user.username}` : "Masuk / Daftar"}
                                        aria-label={isAuthenticated && user ? "Buka Dashboard Akun" : "Masuk ke Akun"}
                                        className={cn(
                                            "p-3 rounded-full transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000]",
                                            isAuthenticated ? "text-[#B4F000]" : "text-slate-300 hover:text-white"
                                        )}
                                    >
                                        <User className="w-5 h-5" />
                                    </Link>

                                    {/* Cart */}
                                    <div ref={cartRef} className="relative ml-1">
                                        <button
                                            type="button"
                                            onClick={() => setIsCartOpen(!isCartOpen)}
                                            className={cn(
                                                "flex items-center gap-2.5 px-5 h-11 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 rounded-full transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0812]",
                                                isCartOpen && "ring-2 ring-white"
                                            )}
                                        >
                                            <span className="text-sm font-extrabold tracking-wide">{totalCount} ITEM</span>
                                            <ShoppingCart className="w-4 h-4" />
                                        </button>

                                        {isCartOpen && (
                                                    <div className="absolute top-full right-0 mt-2 w-96 bg-[#151124] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-[70]">
                                                        <div className="px-4 py-3.5 bg-white/5 border-b border-white/10 flex justify-between items-center">
                                                            <span className="text-white text-sm font-bold uppercase tracking-wider">Keranjang ({totalCount})</span>
                                                            <span className="text-[#B4F000] text-sm font-black">{formatRupiah(subtotal)}</span>
                                                        </div>
                                                        <div className="max-h-80 overflow-y-auto">
                                                            {cart.length > 0 ? (
                                                                cart.map((item) => (
                                                                    <div key={item.product.id} className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-none">
                                                                            <div className="w-14 h-14 rounded-lg bg-[#0B0814] p-0.5 overflow-hidden shrink-0 border border-white/10 flex items-center justify-center">
                                                                                <img src={item.product.image} alt={item.product.title} className="w-full h-full object-contain" />
                                                                            </div>
                                                                            <div className="flex-1 min-w-0">
                                                                                    <div className="text-white text-sm font-bold truncate leading-tight">{item.product.title}</div>
                                                                                    <div className="text-slate-400 text-xs font-medium mt-1">
                                                                                        {item.quantity} x {formatRupiah(item.product.price)}
                                                                                    </div>
                                                                                </div>
                                                                                    <div className="text-[#B4F000] text-sm font-black">
                                                                                        {formatRupiah(item.product.price * item.quantity)}
                                                                                    </div>
                                                                                </div>
                                                                                ))
                                                                                ) : (
                                                                                <div className="p-8 text-center text-slate-400 text-sm italic">Keranjang belanja kosong</div>
                                )}
                                                                            </div>
                                                                            <div className="p-4 bg-white/5 border-t border-white/10">
                                                                                <Link to="/customer/custom-jersey" onClick={() => setIsCartOpen(false)}>
                                                                                        <Button className="w-full h-11 bg-[#B4F000] hover:bg-[#C6FF1A] text-slate-950 text-sm font-extrabold rounded-xl transition-colors">
                                                                                            PROSES PEMESANAN
                                                                                        </Button>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                    )}
                                                                    </div>
            </div>
                                                    </header>
                                                    );
}
