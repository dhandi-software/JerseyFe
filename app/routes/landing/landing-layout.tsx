import { Outlet, useRouteLoaderData, useLocation } from "react-router";
import type { ContextType } from "~/root";
import Header from "~/components/template/Header";
import Footer from "~/components/template/footer";
import Navbar from "~/components/template/navbar";
import { BottomNavMobile } from "~/components/template/navbar/BottomNavMobile";
import { useMediaQuery } from "~/hooks/useMediaQuery";
import { ThemeProvider } from "~/context/ThemeContext";

export default function LandingLayout() {
    const rootData = useRouteLoaderData<ContextType>("root");
    const isSmallViewport = useMediaQuery("(max-width: 767px)");
    const isMobile = (rootData?.isMobile ?? false) || isSmallViewport;
    const location = useLocation();

    const isArticlePage = location.pathname.startsWith("/article/");

    return (
        <ThemeProvider>
            <div className="sticky top-0 z-50 w-full shadow-sm">
                <Header isMobile={isMobile} />
                {!isArticlePage && <Navbar />}
            </div>
            <main className="bg-[#0B0B0F] text-white transition-colors duration-200">
                <Outlet
                    context={{ isMobile: isMobile } satisfies ContextType}
                />
            </main>
            <Footer isMobile={isMobile} />
            {isMobile && <BottomNavMobile />}
        </ThemeProvider>
    );
}
