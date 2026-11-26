import { Outlet, useRouteLoaderData, useLocation } from "react-router";
import type { ContextType } from "~/root";
import Header from "~/components/template/Header";
import Footer from "~/components/template/footer";
import Navbar from "~/components/template/navbar";
import { useMediaQuery } from "~/hooks/useMediaQuery";

export default function LandingLayout() {
    const rootData = useRouteLoaderData<ContextType>("root");
    const isSmallViewport = useMediaQuery("(max-width: 767px)");
    const isMobile = (rootData?.isMobile ?? false) || isSmallViewport;
    const location = useLocation();

    // Hide navbar on article detail pages
    const isArticlePage = location.pathname.startsWith("/article/");

    return (
        <>
            <div className="sticky top-0 z-50 w-full shadow-sm">
                <Header isMobile={isMobile} />
                {!isArticlePage && <Navbar />}
            </div>
            <main className="bg-[#0A0812] text-white">
                <Outlet
                    context={{ isMobile: isMobile } satisfies ContextType}
                />
            </main>
            <Footer isMobile={isMobile} />
        </>
    );
}
