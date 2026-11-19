import { useCallback } from "react";
import { COMPANY_CONTACT, SOCIAL_LINKS } from "~/config/socialLinks";
import { FCSV_COMPANY_PROFILE } from "~/hooks/useHome";
import type {
    FooterContactInfo,
    FooterNavLinkItem,
    FooterSocialItem,
    UseFooterReturn,
} from "~/types";

const FOOTER_PAGE_LINKS: FooterNavLinkItem[] = [
    { label: "Beranda (Home)", to: "/" },
    { label: "Katalog Bahan & Jersey", to: "/#katalog-produk" },
    { label: "Koleksi Jersey Lengkap", to: "/category" },
    { label: "Tentang Kami", to: "/#tentang-kami" },
    { label: "Alur Produksi Workshop", to: "/faq#alur-produksi" },
    { label: "Visi & Misi Perusahaan", to: "/visi-misi" },
];

const FOOTER_SERVICE_LINKS: FooterNavLinkItem[] = [
    { label: "Pesan Custom Jersey", to: "/customer/custom-jersey" },
    { label: "Lacak Progress Pesanan", to: "/tracking" },
    { label: "Bantuan & FAQ", to: "/faq" },
    { label: "Hubungi Admin", to: "/contact" },
];

const FOOTER_SOCIAL_LINKS: FooterSocialItem[] = [
    {
        id: "instagram",
        name: SOCIAL_LINKS.instagram.name,
        url: SOCIAL_LINKS.instagram.url,
        ariaLabel: SOCIAL_LINKS.instagram.ariaLabel,
    },
    {
        id: "facebook",
        name: SOCIAL_LINKS.facebook.name,
        url: SOCIAL_LINKS.facebook.url,
        ariaLabel: SOCIAL_LINKS.facebook.ariaLabel,
    },
    {
        id: "twitter",
        name: SOCIAL_LINKS.twitter.name,
        url: SOCIAL_LINKS.twitter.url,
        ariaLabel: SOCIAL_LINKS.twitter.ariaLabel,
    },
];

export function useFooter(): UseFooterReturn {
    const contactInfo: FooterContactInfo = {
        companyName: FCSV_COMPANY_PROFILE.tagline,
        tagline: "Konveksi Custom Jersey & Sublimasi",
        description: FCSV_COMPANY_PROFILE.summaryQuote,
        workshopAddress: FCSV_COMPANY_PROFILE.workshopAddress,
        operationalHours: FCSV_COMPANY_PROFILE.operationalHours,
        whatsappDisplay: FCSV_COMPANY_PROFILE.whatsappDisplay,
        whatsappHref: `${FCSV_COMPANY_PROFILE.whatsappHref}?text=${encodeURIComponent(
            "Halo Admin FCSV Apparel, saya ingin konsultasi pemesanan jersey custom.",
        )}`,
        email: COMPANY_CONTACT.email,
        emailHref: `mailto:${COMPANY_CONTACT.email}`,
        copyrightText: "© 2026 FCSV Apparel Indonesia. Seluruh hak cipta dilindungi.",
    };

    const handleFooterLinkClick = useCallback((to: string) => {
        if (typeof window === "undefined") return;
        if (to === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        if (to.startsWith("/#")) {
            const targetId = to.replace("/#", "");
            setTimeout(() => {
                const el = document.getElementById(targetId);
                if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                }
            }, 60);
        }
    }, []);

    return {
        contactInfo,
        pageLinks: FOOTER_PAGE_LINKS,
        serviceLinks: FOOTER_SERVICE_LINKS,
        serviceTags: FCSV_COMPANY_PROFILE.serviceTags,
        socialLinks: FOOTER_SOCIAL_LINKS,
        handleFooterLinkClick,
    };
}
