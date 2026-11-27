import { useLocation, useNavigate, Outlet, useRouteLoaderData } from "react-router";
import {
  LayoutDashboard,
  LogOut,
  Users,
  BarChart3,
  ShoppingBag,
  Package,
  RotateCcw,
  User,
  PlusCircle,
  MoreHorizontal,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { ProtectedRoute } from "~/routes/ProtectedRoute";
import { RoleGuard } from "~/routes/RoleGuard";
import { useAuth } from "~/hooks/useAuth";
import { orderService } from "~/services/orderService";
import type { ContextType } from "~/root";
import React from "react";

import { SidebarProvider, Sidebar, SidebarContent, useSidebar } from "~/components/ui/sidebar";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "~/components/ui/drawer";
import { cn } from "~/lib/utils";

type MenuKey =
  | "dashboard"
  | "users"
  | "monitoring-pesanan"
  | "bahan-baju"
  | "omset"
  | "retur-barang"
  | "buat-pesanan"
  | "profile"
  | "logout";

const pathToKey = (pathname: string): MenuKey | undefined => {
  if (pathname.startsWith("/admin/users") || pathname.startsWith("/admin/create-account") || pathname.startsWith("/admin/edit-account")) return "users";
  if (pathname.startsWith("/admin/monitoring-pesanan")) return "monitoring-pesanan";
  if (pathname.startsWith("/admin/bahan-baju")) return "bahan-baju";
  if (pathname.startsWith("/admin/omset")) return "omset";
  if (pathname.startsWith("/admin/retur-barang")) return "retur-barang";
  if (pathname.startsWith("/admin/buat-pesanan")) return "buat-pesanan";
  if (pathname.startsWith("/admin/profile")) return "profile";
  if (pathname === "/admin" || pathname.endsWith("/admin") || pathname === "/admin/")
    return "dashboard";
  return undefined;
};

const getMobilePageMeta = (pathname: string): { title: string; backTo?: string } => {
  if (pathname.startsWith("/admin/bahan-baju/create")) return { title: "Tambah Bahan", backTo: "/admin/bahan-baju" };
  if (pathname.startsWith("/admin/bahan-baju/edit")) return { title: "Edit Bahan", backTo: "/admin/bahan-baju" };
  if (pathname.startsWith("/admin/bahan-baju/detail")) return { title: "Detail Bahan", backTo: "/admin/bahan-baju" };
  if (pathname.startsWith("/admin/bahan-baju")) return { title: "Stok Bahan" };
  if (pathname.startsWith("/admin/create-account")) return { title: "Tambah Akun", backTo: "/admin/users" };
  if (pathname.startsWith("/admin/edit-account")) return { title: "Edit Akun", backTo: "/admin/users" };
  if (pathname.startsWith("/admin/users")) return { title: "Kelola Akun" };
  if (pathname.startsWith("/admin/monitoring-pesanan")) return { title: "Monitoring Pesanan" };
  if (pathname.startsWith("/admin/buat-pesanan")) return { title: "Buat Pesanan" };
  if (pathname.startsWith("/admin/omset")) return { title: "Omset Transaksi" };
  if (pathname.startsWith("/admin/retur-barang")) return { title: "Retur Barang" };
  if (pathname.startsWith("/admin/profile")) return { title: "Profil Saya" };
  return { title: "Beranda Admin" };
};

const menuItems = [
  {
    key: "dashboard" as MenuKey,
    title: "Dashboard",
    icon: LayoutDashboard,
    url: "/admin",
  },
  {
    key: "buat-pesanan" as MenuKey,
    title: "Buat Pesanan",
    icon: PlusCircle,
    url: "/admin/buat-pesanan",
  },
  {
    key: "users" as MenuKey,
    title: "User Management",
    icon: Users,
    url: "/admin/users",
  },
  {
    key: "monitoring-pesanan" as MenuKey,
    title: "Monitoring Pesanan",
    icon: ShoppingBag,
    url: "/admin/monitoring-pesanan",
  },
  {
    key: "omset" as MenuKey,
    title: "Omset Transaksi",
    icon: BarChart3,
    url: "/admin/omset",
  },
  {
    key: "bahan-baju" as MenuKey,
    title: "Bahan Baju",
    icon: Package,
    url: "/admin/bahan-baju",
  },
  {
    key: "retur-barang" as MenuKey,
    title: "Retur Barang",
    icon: RotateCcw,
    url: "/admin/retur-barang",
  },
  {
    key: "profile" as MenuKey,
    title: "Profil Saya",
    icon: User,
    url: "/admin/profile",
  },
];

const primaryMobileNav = [
  { key: "dashboard" as MenuKey, label: "Beranda", icon: LayoutDashboard, url: "/admin" },
  { key: "monitoring-pesanan" as MenuKey, label: "Pesanan", icon: ShoppingBag, url: "/admin/monitoring-pesanan" },
  { key: "buat-pesanan" as MenuKey, label: "Buat", icon: PlusCircle, url: "/admin/buat-pesanan" },
  { key: "bahan-baju" as MenuKey, label: "Stok", icon: Package, url: "/admin/bahan-baju" },
];

const secondaryMobileNav = [
  { key: "omset" as MenuKey, label: "Omset Transaksi", desc: "Laporan pemasukan & grafik", icon: BarChart3, url: "/admin/omset" },
  { key: "retur-barang" as MenuKey, label: "Retur Barang", desc: "Kelola pengembalian produksi", icon: RotateCcw, url: "/admin/retur-barang" },
  { key: "users" as MenuKey, label: "Kelola Akun", desc: "Customer & tim internal", icon: Users, url: "/admin/users" },
  { key: "profile" as MenuKey, label: "Profil Saya", desc: "Pengaturan akun admin", icon: User, url: "/admin/profile" },
];

export function AppSidebar({ pendingCount }: { pendingCount: number }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { setOpenMobile, isMobile } = useSidebar();
  const active = pathToKey(location.pathname) ?? "dashboard";

  const handleNavigate = React.useCallback((key: MenuKey) => {
    const item = menuItems.find((item) => item.key === key);
    if (item) {
      if (isMobile) setOpenMobile(false);
      navigate(item.url);
      return;
    }

    if (key === "logout") {
      logout();
    }
  }, [isMobile, navigate, logout, setOpenMobile]);

  return (
    <Sidebar className="border-r-0 bg-slate-950 overflow-y-hidden hidden md:flex">
      <SidebarContent className="bg-slate-950 flex flex-col py-8 px-6 custom-scrollbar text-slate-300">
        <div className="mb-10 flex justify-center w-full px-2">
          <div className="bg-white/5 p-4 rounded-2xl w-full flex justify-center shadow-inner border border-white/10">
            <img
              src="/images/FCSV.png"
              alt="Logo FCSV"
              className="h-16 w-auto object-contain mx-auto"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 flex-1">
          <div className="flex flex-col gap-4">
            <h2 className="px-3 text-xs font-black text-slate-500 tracking-[0.2em] uppercase mb-2">
              Admin Menu
            </h2>
            <div className="flex flex-col gap-1">
              {menuItems.map((item) => {
                const isActive = active === item.key;
                const IconComponent = item.icon;

                return (
                  <div key={item.key} className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.key)}
                      className={cn(
                        "group flex items-center gap-4 px-4 py-3.5 rounded-2xl cursor-pointer transition-all duration-300 text-left w-full",
                        isActive ? "bg-[#D25026]/10 text-[#D25026] ring-1 ring-[#D25026]/20 shadow-lg shadow-[#D25026]/10" : "hover:bg-white/5 text-slate-400 hover:text-slate-200",
                      )}
                    >
                      <div
                        className={cn(
                          "flex items-center justify-center rounded-xl w-10 h-10 shrink-0 transition-all duration-300",
                          isActive ? "bg-[#D25026] text-white shadow-md shadow-[#D25026]/40" : "bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white"
                        )}
                      >
                        <IconComponent className="w-5 h-5 text-current" />
                      </div>
                      <span
                        className={cn(
                          "flex-1 font-bold text-sm transition-colors",
                          isActive ? "text-[#D25026]" : "text-slate-400 group-hover:text-slate-200"
                        )}
                      >
                        {item.title}
                      </span>
                      {item.key === "monitoring-pesanan" && pendingCount > 0 && (
                        <div className="relative flex items-center justify-center shrink-0 ml-auto mr-1">
                          <div className="relative w-6 h-6 rounded-full bg-red-600 flex items-center justify-center shadow-md border border-white">
                            <span className="text-white text-[10px] font-black leading-none">{pendingCount}</span>
                          </div>
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-8">
          <button
            type="button"
            onClick={() => handleNavigate("logout")}
            className="w-full flex items-center gap-4 px-4 py-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl hover:bg-red-500/20 transition-all duration-300 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
              <LogOut className="w-5 h-5 text-red-400 group-hover:text-red-300 transition-colors" />
            </div>
            <span className="font-bold text-sm text-red-400 group-hover:text-red-300 transition-colors">Log Out</span>
          </button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

function MobileAdminNavigation({ pendingCount }: { pendingCount: number }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [moreOpen, setMoreOpen] = React.useState(false);
  const [confirmLogout, setConfirmLogout] = React.useState(false);

  const active = pathToKey(location.pathname) ?? "dashboard";
  const isSecondaryActive = secondaryMobileNav.some((item) => item.key === active);

  const handleOpenChange = (open: boolean) => {
    setMoreOpen(open);
    if (!open) setConfirmLogout(false);
  };

  return (
    <>
      <nav
        aria-label="Navigasi utama admin"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950 text-slate-400 border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {primaryMobileNav.map((item) => {
            const isActive = active === item.key;
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => navigate(item.url)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D25026]",
                  isActive ? "text-[#D25026]" : "text-slate-400 active:text-white"
                )}
              >
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#D25026] rounded-full" />
                )}
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.key === "monitoring-pesanan" && pendingCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center leading-none">
                      {pendingCount > 99 ? "99+" : pendingCount}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold leading-none truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            className={cn(
              "relative flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D25026]",
              isSecondaryActive || moreOpen ? "text-[#D25026]" : "text-slate-400 active:text-white"
            )}
          >
            {isSecondaryActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#D25026] rounded-full" />
            )}
            <MoreHorizontal className="w-5 h-5" />
            <span className="text-[11px] font-semibold leading-none">Lainnya</span>
          </button>
        </div>
      </nav>

      <Drawer open={moreOpen} onOpenChange={handleOpenChange}>
        <DrawerContent className="bg-white border-slate-200 rounded-t-3xl px-4 pb-8 pt-2 max-h-[85vh]">
          <DrawerHeader className="px-2 pb-3 pt-2 text-left">
            <DrawerTitle className="text-base font-bold text-slate-900">
              Menu Lainnya
            </DrawerTitle>
          </DrawerHeader>

          <div className="space-y-1.5 overflow-y-auto">
            {secondaryMobileNav.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    handleOpenChange(false);
                    navigate(item.url);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3.5 px-3.5 py-3 min-h-[54px] rounded-2xl transition-colors text-left cursor-pointer",
                    isActive
                      ? "bg-[#D25026]/10 text-[#D25026]"
                      : "bg-slate-50 text-slate-800 active:bg-slate-100"
                  )}
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      isActive ? "bg-[#D25026] text-white" : "bg-white text-slate-600 border border-slate-200/80"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold leading-tight truncate">{item.label}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100">
            {confirmLogout ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmLogout(false)}
                  className="flex-1 min-h-[48px] rounded-xl bg-slate-100 text-slate-700 text-sm font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenChange(false);
                    logout();
                  }}
                  className="flex-1 min-h-[48px] rounded-xl bg-red-600 text-white text-sm font-bold cursor-pointer"
                >
                  Ya, Keluar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmLogout(true)}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-red-50 text-red-600 border border-red-200/80 text-sm font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar Akun</span>
              </button>
            )}
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const rootData = useRouteLoaderData<ContextType>("root");
  const isMobile = rootData?.isMobile ?? false;
  const [pendingCount, setPendingCount] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    const fetchPending = async () => {
      try {
        const data = await orderService.getOrders();
        if (active && Array.isArray(data)) {
          const count = data.filter((order: any) => {
            const status = (order.status || "").toUpperCase();
            return status === "MENUNGGU" || status === "MENUNGGU VERIFIKASI";
          }).length;
          setPendingCount(count);
        }
      } catch (error) {
        console.error("Failed to fetch pending count:", error);
      }
    };
    fetchPending();
    const interval = setInterval(fetchPending, 30000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const pageMeta = getMobilePageMeta(location.pathname);
  const activeKey = pathToKey(location.pathname) ?? "dashboard";

  return (
    <ProtectedRoute>
      <RoleGuard allowedRoles={["admin"]}>
        <SidebarProvider isMobile={isMobile}>
          <div className="flex w-full h-dvh overflow-hidden bg-[#FAFAFA]">
            <AppSidebar pendingCount={pendingCount} />
            <main className="flex-1 w-full min-w-0 h-full overflow-y-auto overflow-x-hidden pb-24 md:pb-12">
              <header className="md:hidden sticky top-0 z-30 h-14 px-4 bg-slate-950 text-white border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {pageMeta.backTo ? (
                    <button
                      type="button"
                      onClick={() => navigate(pageMeta.backTo!)}
                      aria-label="Kembali"
                      className="w-10 h-10 -ml-2 rounded-xl flex items-center justify-center text-slate-200 active:bg-white/10 cursor-pointer shrink-0"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                  ) : (
                    <img
                      src="/images/FCSV.png"
                      alt="FCSV"
                      className="h-7 w-auto object-contain shrink-0"
                    />
                  )}
                  <h1 className="text-base font-bold tracking-tight truncate">
                    {pageMeta.title}
                  </h1>
                </div>

                {activeKey !== "monitoring-pesanan" && pendingCount > 0 && (
                  <button
                    type="button"
                    onClick={() => navigate("/admin/monitoring-pesanan")}
                    className="shrink-0 min-h-[36px] px-2.5 rounded-lg bg-[#D25026] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{pendingCount} Menunggu</span>
                  </button>
                )}
              </header>

              <Outlet context={{ isMobile }} />
            </main>
            <MobileAdminNavigation pendingCount={pendingCount} />
          </div>
        </SidebarProvider>
      </RoleGuard>
    </ProtectedRoute>
  );
}
