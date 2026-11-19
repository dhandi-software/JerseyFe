import { useMemo, useState } from "react";
import type { FaqCategory, FaqCategoryOption, FaqItem, WorkshopStage } from "~/types/faq";

export const FAQ_CATEGORIES: FaqCategoryOption[] = [
    { id: "semua", label: "Semua Topik" },
    { id: "pemesanan", label: "Pemesanan & Bahan" },
    { id: "produksi", label: "Desain & Produksi" },
    { id: "pembayaran", label: "Pembayaran & Invoice" },
    { id: "pengiriman", label: "Pengiriman & Garansi" },
];

export const WORKSHOP_STAGES: WorkshopStage[] = [
    {
        step: "01",
        statusCode: "MENUNGGU",
        title: "Pemesanan & Verifikasi",
        summary: "Pilih bahan, input anggota, dan konfirmasi pembayaran awal.",
        detail: "Pelanggan memilih bahan baju yang tersedia, mengisi daftar nama, ukuran (S–4XL), pilihan lengan, dan referensi desain. Pesanan diverifikasi admin setelah pembayaran DP atau Lunas diterima.",
    },
    {
        step: "02",
        statusCode: "DESAIN",
        title: "Pembuatan Mockup Desain",
        summary: "Tim desainer menyiapkan visual jersey sesuai referensi tim.",
        detail: "Tim desain FCSV menyusun mockup jersey lengkap dengan logo, motif, dan warna tim Anda. Anda dapat meninjau pratinjau desain dan mengajukan revisi hingga disetujui (ACC Desain).",
    },
    {
        step: "03",
        statusCode: "LAYOUT",
        title: "Layout Pola & Data Anggota",
        summary: "Penyesuaian pola cetak per ukuran, nama, dan nomor punggung.",
        detail: "Setelah desain disetujui, file masuk tahap layout pola sesuai ukuran masing-masing anggota (S hingga 4XL, lengan pendek/panjang) agar proporsi cetak presisi di setiap jersey.",
    },
    {
        step: "04",
        statusCode: "PRINT",
        title: "Cetak Sublimasi & Press",
        summary: "Printing tinta sublimasi resolusi tinggi dan heat-press ke kain.",
        detail: "Desain dicetak menggunakan mesin sublimasi lalu dipress dengan suhu terkalibrasi ke kain pilihan sehingga warna tajam, meresap ke serat kain, dan tidak mudah pudar.",
    },
    {
        step: "05",
        statusCode: "FINISHING",
        title: "Jahit, QC & Finishing",
        summary: "Penjahitan rapi dan pengecekan kualitas per baju & celana.",
        detail: "Kain hasil press dijahit oleh tim konveksi workshop, lalu melewati tahap Quality Control (QC) untuk memastikan jahitan kuat, ukuran sesuai, dan kelengkapan setiap anggota terpenuhi.",
    },
    {
        step: "06",
        statusCode: "SELESAI",
        title: "Packing & Pengambilan / Kirim",
        summary: "Pesanan dikemas rapi, siap diambil di workshop atau dikirim.",
        detail: "Setelah packing selesai dan sisa tagihan (jika DP) dilunasi, pesanan dapat langsung diambil di Workshop Kopo, Serang (Self-Pickup) atau dikirim ke alamat tujuan Anda.",
    },
];

export const FAQ_ITEMS: FaqItem[] = [
    {
        id: "cara-pesan",
        category: "pemesanan",
        question: "Bagaimana cara memesan custom jersey di FCSV Apparel?",
        answer: "Pilih bahan baju dari katalog, masukkan data pelanggan beserta daftar anggota (nama jersey, ukuran S–4XL, lengan pendek/panjang, dan nomor punggung opsional), unggah referensi desain, lalu pilih metode pembayaran (DP atau Lunas) dan pengiriman. Anda juga dapat memesan langsung dibantu admin melalui WhatsApp.",
    },
    {
        id: "nomor-punggung-opsional",
        category: "pemesanan",
        question: "Apakah nomor punggung wajib diisi untuk setiap anggota?",
        answer: "Tidak wajib. Nomor punggung bersifat opsional—jika tim atau komunitas Anda membuat jersey tanpa nomor punggung, kolom nomor punggung cukup dikosongkan. Nama jersey juga mendukung karakter khusus maupun aksara lain.",
    },
    {
        id: "bahan-ketersediaan",
        category: "pemesanan",
        question: "Bahan kain apa saja yang tersedia dan bagaimana mengecek ketersediaannya?",
        answer: "Kami menyediakan pilihan kain olahraga seperti Dryfit Milano, Polyester Cool-Tech, Benzema, dan varian kain sublimasi lainnya. Status ketersediaan bahan (Tersedia, Tipis, atau Habis) selalu diperbarui langsung oleh tim workshop di halaman katalog bahan.",
    },
    {
        id: "ukuran-jumbo",
        category: "pemesanan",
        question: "Ukuran apa saja yang tersedia? Apakah ukuran besar (3XL/4XL) ada biaya tambahan?",
        answer: "Tersedia ukuran S, M, L, XL, 2XL, 3XL, hingga 4XL dengan opsi lengan pendek maupun lengan panjang. Untuk ukuran jumbo (3XL ke atas), sistem otomatis menghitung penyesuaian biaya bahan pada estimasi total pesanan Anda.",
    },
    {
        id: "lama-produksi",
        category: "produksi",
        question: "Berapa lama estimasi pengerjaan di workshop FCSV?",
        answer: "Estimasi pengerjaan normal adalah 7–14 hari kerja terhitung sejak desain akhir disetujui (ACC Desain) dan pembayaran DP/Lunas terverifikasi, menyesuaikan jumlah pesanan serta antrean produksi berjalan.",
    },
    {
        id: "revisi-desain",
        category: "produksi",
        question: "Apakah saya bisa meminta revisi sebelum jersey dicetak?",
        answer: "Bisa. Pada tahap DESAIN, tim desainer akan mengirimkan mockup terlebih dahulu. Proses tidak akan lanjut ke tahap LAYOUT dan PRINT sebelum Anda menyetujui mockup desain final tersebut.",
    },
    {
        id: "lacak-pesanan",
        category: "produksi",
        question: "Bagaimana cara memantau progres pesanan saya secara real-time?",
        answer: "Gunakan menu Lacak Pesanan dan masukkan Kode Pesanan (contoh: JK-XXXXXX) dari invoice Anda. Anda dapat melihat status terkini mulai dari Menunggu, Desain, Layout, Print, Finishing, hingga Selesai secara transparan.",
    },
    {
        id: "pembayaran-dp-invoice",
        category: "pembayaran",
        question: "Bagaimana sistem pembayaran DP, pelunasan, dan bukti invoice-nya?",
        answer: "Pembayaran dilakukan melalui Transfer Bank BCA (4921897272 a/n BAHRUDIN YUSUF). Anda dapat memilih pembayaran DP (uang muka) di awal lalu melunasi sisa tagihan sebelum pengambilan/pengiriman, atau langsung Full Cash (Lunas). Invoice resmi PDF dapat diunduh langsung dari halaman detail/lacak pesanan.",
    },
    {
        id: "pengiriman-pickup",
        category: "pengiriman",
        question: "Apakah pesanan bisa diambil langsung di workshop atau dikirim?",
        answer: "Keduanya tersedia. Anda dapat memilih Self-Pickup (Ambil di Tempat) di Workshop FCSV Apparel, Jalan Raya Cikande Kopo, Kp. Padaharan, Ds. Rancasumur RT 001/RW 001, Kec. Kopo, Kab. Serang, Banten 42178 (Senin–Sabtu, 08.00–17.00 WIB), atau pengiriman/COD ke alamat tujuan.",
    },
    {
        id: "retur-komplain",
        category: "pengiriman",
        question: "Bagaimana jika ada kesalahan cetak nama, ukuran, atau cacat produksi?",
        answer: "Kami menerapkan pengecekan QC sebelum packing. Apabila tetap ditemukan cacat produksi atau ketidaksesuaian dengan data pesanan yang telah disetujui, segera hubungi admin melalui WhatsApp dengan menyertakan kode pesanan dan foto/video bukti agar dapat diproses melalui layanan retur workshop.",
    },
];

export function useFaq() {
    const [activeCategory, setActiveCategory] = useState<FaqCategory>("semua");
    const [searchQuery, setSearchQuery] = useState("");
    const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

    const filteredFaqs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return FAQ_ITEMS.filter((item) => {
            if (activeCategory !== "semua" && item.category !== activeCategory) {
                return false;
            }
            if (!q) return true;
            return (
                item.question.toLowerCase().includes(q) ||
                item.answer.toLowerCase().includes(q)
            );
        });
    }, [activeCategory, searchQuery]);

    const toggleFaq = (id: string) => {
        setOpenFaqId((prev) => (prev === id ? null : id));
    };

    const resetFilters = () => {
        setActiveCategory("semua");
        setSearchQuery("");
    };

    return {
        categories: FAQ_CATEGORIES,
        stages: WORKSHOP_STAGES,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        openFaqId,
        toggleFaq,
        filteredFaqs,
        resetFilters,
    };
}
