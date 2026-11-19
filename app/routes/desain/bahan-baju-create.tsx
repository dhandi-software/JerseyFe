import { useOutletContext } from "react-router";
import { BahanBajuCreateDesktop, BahanBajuCreateMobile } from "~/features/admin/bahan-baju";

export default function DesainBahanBajuCreateRoute() {
    const { isMobile } = useOutletContext<{ isMobile: boolean }>();
    return isMobile ? <BahanBajuCreateMobile /> : <BahanBajuCreateDesktop />;
}
