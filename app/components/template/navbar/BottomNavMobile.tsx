import { Link, useLocation } from "react-router";
import { Home, LayoutGrid, Shirt, Compass, User } from "lucide-react";
import { cn } from "~/lib/utils";
import { useAuth, getDashboardPathForRole } from "~/context/AuthContext";

export function BottomNavMobile() {
    const location = useLocation();
    const { user, isAuthenticated } = useAuth();

    const accountHref =
        isAuthenticated && user ? getDashboardPathForRole(user.role) : "/login";

    const navItems = [
        { label: "Beranda", href: "/", icon: Home },
        { label: "Katalog", href: "/category", icon: LayoutGrid },
        { label: "Custom", href: "/customer/custom-jersey", icon: Shirt },
        { label: "Lacak", href: "/tracking", icon: Compass },
        {
            label: isAuthenticated ? "Akun" : "Masuk",
            href: accountHref,
            icon: User,
        },
    ];

    return (
        <nav
            aria-label="Navigasi Utama Mobile FCSV"
            className="fixed bottom-0 left-0 right-0 z-50 w-full bg-[#0D0A18]/95 backdrop-blur-md border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.45)] pb-[env(safe-area-inset-bottom)]"
        >
            <div className="flex items-center justify-around w-full h-16 px-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                        item.href === "/"
                            ? location.pathname === "/"
                            : location.pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.label}
                            to={item.href}
                            className={cn(
                                "flex-1 min-w-0 h-full flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
                                isActive
                                    ? "text-[#B4F000] font-bold"
                                    : "text-slate-400 hover:text-white",
                            )}
                        >
                            <Icon
                                className={cn(
                                    "w-5 h-5 shrink-0",
                                    isActive
                                        ? "text-[#B4F000] stroke-[2.2]"
                                        : "text-slate-400 stroke-[1.8]",
                                )}
                            />
                            <span className="leading-none truncate max-w-full">
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
