import { FCSV_COMPANY_PROFILE } from "~/hooks/useHome";
import type { VisiMisiPageData } from "~/types";

const VISI_MISI_DATA: VisiMisiPageData = {
    companyName: FCSV_COMPANY_PROFILE.tagline,
    headline: "Visi & Misi FCSV Apparel Indonesia",
    subtitle:
        "Komitmen kerja workshop kami dalam memproduksi seragam olahraga custom yang presisi, nyaman dipakai bertanding, dan merepresentasikan identitas setiap tim.",
    visionTitle: "Visi Perusahaan",
    visionStatement:
        "Menjadi brand custom jersey terpercaya di Indonesia yang menghadirkan apparel olahraga berkualitas, inovatif, dan berkarakter untuk mendukung identitas serta semangat setiap tim dan komunitas.",
    visionSupportingText:
        "Setiap pesanan dikerjakan langsung di workshop kami dengan memadukan pemilihan bahan dryfit berdaya serap tinggi, ketajaman warna sublimasi, kerapian jahitan, serta pemantauan status produksi secara terbuka dari tahap desain hingga pengiriman.",
    pillarsTitle: "Standar Kerja di Workshop FCSV",
    pillars: [
        {
            label: "Material & Sublimasi",
            value: "Kain Dryfit Pilihan & Cetak Resolusi Tinggi",
            description:
                "Setiap bahan melewati pengecekan gramasi dan ketajaman transfer warna agar awet dipakai bertanding maupun latihan rutin.",
        },
        {
            label: "Transparansi Produksi",
            value: "Pemantauan Status Baju & Celana per Anggota",
            description:
                "Pelanggan dapat memeriksa progres verifikasi, mockup desain, pola layout, press sublimasi, hingga jahit secara langsung.",
        },
        {
            label: "Cakupan Layanan",
            value: "Komunitas, Sekolah, Kampus, Klub & Instansi",
            description:
                "Melayani pemesanan seragam olahraga dengan ukuran lengkap mulai dari Reguler (XS-2XL) hingga Big Size (3XL-5XL).",
        },
    ],
    missionTitle: "Misi Perusahaan",
    missionSubtitle:
        "Enam langkah nyata yang dijalankan oleh tim desain, operator cetak sublimasi, penjahit, dan admin FCSV pada setiap pesanan:",
    missions: [
        {
            number: "01",
            title: "Kualitas Bahan & Cetak Premium",
            description:
                "Menghadirkan produk jersey custom dengan kualitas bahan dryfit pilihan dan ketajaman cetak sublimasi full print yang tahan lama.",
        },
        {
            number: "02",
            title: "Pelayanan Cepat & Terarah",
            description:
                "Memberikan konsultasi pemilihan bahan, rincian ukuran pemain, dan pendampingan pemesanan yang responsif serta jelas.",
        },
        {
            number: "03",
            title: "Desain Sesuai Karakter Tim",
            description:
                "Membantu pelanggan mewujudkan desain jersey yang modern, proporsional, dan mencerminkan identitas khas tim maupun komunitas.",
        },
        {
            number: "04",
            title: "Ketepatan Waktu Pengerjaan",
            description:
                "Menjaga jadwal kerja di setiap tahapan workshop secara terukur agar pesanan selesai tepat waktu sesuai kesepakatan.",
        },
        {
            number: "05",
            title: "Kenyamanan Pola & Jahitan",
            description:
                "Mengembangkan pola potongan baju dan celana olahraga yang ergonomis, leluasa bergerak, dan rapi di berbagai ukuran tubuh.",
        },
        {
            number: "06",
            title: "Mitra Jangka Panjang Komunitas & Instansi",
            description:
                "Menjadi rekanan produksi tepercaya bagi klub olahraga, sekolah, perguruan tinggi, dan instansi di seluruh Indonesia.",
        },
    ],
    workshopAddress: FCSV_COMPANY_PROFILE.workshopAddress,
    operationalHours: FCSV_COMPANY_PROFILE.operationalHours,
    whatsappDisplay: FCSV_COMPANY_PROFILE.whatsappDisplay,
    whatsappHref: `${FCSV_COMPANY_PROFILE.whatsappHref}?text=${encodeURIComponent(
        "Halo Admin FCSV Apparel, saya ingin berkonsultasi mengenai pemesanan jersey tim.",
    )}`,
};

export function useVisiMisi(): VisiMisiPageData {
    return VISI_MISI_DATA;
}
