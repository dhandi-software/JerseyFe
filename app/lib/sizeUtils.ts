import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { createAutoTableEmojiHooks, drawPdfText, ensurePdfFontsForTexts } from "./emojiCanvasHelper";

export const SIZE_ORDER = [
    'XXS',
    'XS',
    'S',
    'M',
    'L',
    'XL',
    'XXL',
    '2XL',
    '3XL',
    '4XL',
    '5XL',
    '6XL'
];

export const parsePlayerSizeAndSleeve = (rawSize?: string): { sizeOnly: string; sleeve: string } => {
    const raw = (rawSize || "-").trim();
    if (raw.includes("(")) {
        const parts = raw.split("(");
        return {
            sizeOnly: parts[0].trim() || "-",
            sleeve: parts[1]?.replace(")", "").trim() || "-",
        };
    }
    if (raw.includes("-") && raw.length > 1) {
        const parts = raw.split("-");
        return {
            sizeOnly: parts[0].trim() || "-",
            sleeve: parts.slice(1).join("-").trim() || "-",
        };
    }
    return { sizeOnly: raw || "-", sleeve: "-" };
};

/**
 * Sorts an array of player objects by their size based on the standard SIZE_ORDER.
 * @param players Array of player objects with a 'size' property.
 * @returns Sorted array of players.
 */
export const sortPlayersBySize = (players: any[]) => {
    return [...players].sort((a, b) => {
        const rawA = (a.size || a.playerSize || "").toUpperCase();
        const rawB = (b.size || b.playerSize || "").toUpperCase();
        const sizeA = parsePlayerSizeAndSleeve(rawA).sizeOnly;
        const sizeB = parsePlayerSizeAndSleeve(rawB).sizeOnly;

        const indexA = SIZE_ORDER.indexOf(sizeA);
        const indexB = SIZE_ORDER.indexOf(sizeB);

        if (indexA !== -1 && indexB !== -1) return indexA - indexB;
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;

        return rawA.localeCompare(rawB);
    });
};

export const filterPlayersByQuery = (players: any[], query: string) => {
    const sorted = sortPlayersBySize(players || []);
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((item: any) => {
        const name = String(item.playerName || item.name || "").toLowerCase();
        const number = String(item.playerNumber || item.number || "").toLowerCase();
        const sizeRaw = String(item.playerSize || item.size || "").toLowerCase();
        const { sizeOnly, sleeve } = parsePlayerSizeAndSleeve(item.playerSize || item.size);
        return (
            name.includes(q) ||
            number.includes(q) ||
            sizeRaw.includes(q) ||
            sizeOnly.toLowerCase().includes(q) ||
            sleeve.toLowerCase().includes(q)
        );
    });
};



export const downloadPlayersPDF = async (order: any) => {
    await ensurePdfFontsForTexts([
        order.customer,
        order.customerName,
        ...(order.playerInfo || []).map((p: any) => p.name || p.playerName),
    ]);

    const doc = new jsPDF();
    const orderId = String(order.orderId || (typeof order.id === "string" ? order.id : "") || order.id || "ORD-0001");
    const customer = order.customer || order.customerName || "GUEST";
    const date = order.date || (order.createdAt ? new Date(order.createdAt).toLocaleDateString('id-ID') : "-");
    const totalAmount = order.totalAmount || 0;
    const qty = order.playerInfo.length || 0;
    const pricePerItem = qty > 0 ? totalAmount / qty : 0;

    // --- Header ---
    doc.setFillColor(30, 58, 138); // Dark Blue #1e3a8a
    doc.rect(0, 0, 210, 30, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("FCSV Custom Jersey", 15, 18);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("Penyedia Layanan Custom Jersey & Sportswear Premium", 15, 24);

    // --- Info Grid ---
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("DETAIL PESANAN", 15, 45);
    doc.setDrawColor(238, 238, 238);
    doc.line(15, 48, 195, 48);

    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.setFont("helvetica", "normal");
    doc.text("ID PESANAN", 15, 58);
    doc.text("PELANGGAN", 60, 58);
    doc.text("TANGGAL", 130, 58);
    doc.text("STATUS", 175, 58);

    doc.setTextColor(30, 30, 30);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(orderId, 15, 65);

    // Handle long email/username
    const customerText = customer.length > 25 ? customer.substring(0, 22) + "..." : customer;
    drawPdfText(doc, customerText, 60, 65, { fontSize: 10, fontWeight: "bold", textColor: "#1e1e1e", maxWidth: 65 });
    doc.text(date, 130, 65);
    doc.text(order.status || "-", 175, 65);

    // --- Table ---
    const tableData = (order.playerInfo || []).map((p: any, index: number) => [
        (index + 1).toString(),
        (p.name || p.playerName || "-").toUpperCase(),
        p.number || p.playerNumber || "-",
        p.playerSize || p.size || "-"
    ]);

    const emojiHooks = createAutoTableEmojiHooks(doc, {
        fontSize: 9,
        scale: 4,
        textColor: '#1e293b'
    });

    autoTable(doc, {
        startY: 75,
        head: [['NO', 'NAMA PEMAIN', 'NOMOR', 'UKURAN']],
        body: tableData,
        theme: 'striped',
        headStyles: {
            fillColor: [248, 250, 252],
            textColor: [51, 65, 85],
            fontStyle: 'bold',
            halign: 'center',
            lineWidth: 0.1,
            lineColor: [226, 232, 240]
        },
        bodyStyles: {
            textColor: [30, 41, 59],
            fontSize: 9,
            cellPadding: 5
        },
        columnStyles: {
            0: { halign: 'center', cellWidth: 15 },
            1: { halign: 'left' },
            2: { halign: 'center', cellWidth: 30 },
            3: { halign: 'center', cellWidth: 30 }
        },
        alternateRowStyles: {
            fillColor: [248, 250, 252]
        },
        margin: { left: 15, right: 15 },
        didParseCell: emojiHooks.didParseCell,
        didDrawCell: emojiHooks.didDrawCell
    });

    // --- Summary Section ---
    const finalY = (doc as any).lastAutoTable.finalY + 15;
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);

    doc.text("Jumlah Item:", 110, finalY);
    doc.text("Harga per Item:", 110, finalY + 7);

    doc.setTextColor(30, 30, 30);
    doc.setFont("helvetica", "bold");
    doc.text(`${qty} Jersey`, 195, finalY, { align: 'right' });
    doc.text(formatCurrency(pricePerItem), 195, finalY + 7, { align: 'right' });

    doc.setDrawColor(200, 200, 200);
    doc.line(110, finalY + 12, 195, finalY + 12);

    doc.setFontSize(12);
    doc.setTextColor(30, 58, 138); // Blue
    doc.text("TOTAL PEMBAYARAN", 110, finalY + 22);
    doc.setFontSize(16);
    doc.text(formatCurrency(totalAmount), 195, finalY + 22, { align: 'right' });

    // --- Footer ---
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
            `FCSV Official | Halaman ${i} dari ${pageCount}`,
            105,
            285,
            { align: "center" }
        );
    }

    doc.save(`Pesanan_FCSV_${orderId}.pdf`);
};

export const SIZE_REGEX = /\b(XXS|XS|S|M|L|XL|XXL|2XL|3XL|4XL|5XL|6XL)\b/i;

export const downloadOmsetPDF = (
    data: any[],
    periodText: string,
    currentTotal: number,
    totalPengeluaran: number = 0,
    netProfit: number = 0
) => {
    const doc = new jsPDF();
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    const dateStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    // --- Header ---
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 210, 32, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("FCSV APPAREL INDONESIA", 15, 18);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("Laporan Analisis Omset & Transaksi Penjualan Jersey", 15, 25);

    // --- Report Metadata ---
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("LAPORAN OMSET PENJUALAN", 15, 48);
    doc.setDrawColor(230, 230, 230);
    doc.line(15, 51, 195, 51);

    doc.setFontSize(8);
    doc.setTextColor(140, 140, 140);
    doc.setFont("helvetica", "normal");
    doc.text("TANGGAL CETAK", 15, 60);
    doc.text("CAKUPAN LAPORAN", 65, 60);
    doc.text("TOTAL OMSET PERIODE", 130, 60);

    doc.setTextColor(30, 30, 30);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(dateStr, 15, 67);
    doc.text(periodText, 65, 67);
    doc.setTextColor(210, 80, 38); // Brand color #D25026
    doc.text(formatCurrency(currentTotal), 130, 67);

    // --- Table ---
    const tableData = data.map((item: any, index: number) => [
        (index + 1).toString(),
        (item.name || "-").toUpperCase(),
        formatCurrency(item.pv || 0)
    ]);

    autoTable(doc, {
        startY: 77,
        head: [['NO', 'PERIODE / TANGGAL', 'OMSET PENJUALAN']],
        body: tableData,
        theme: 'striped',
        headStyles: {
            fillColor: [30, 41, 59], // slate-800
            textColor: [255, 255, 255],
            fontStyle: 'bold',
            halign: 'center',
            lineWidth: 0.1,
            lineColor: [51, 65, 85]
        },
        bodyStyles: {
            textColor: [50, 50, 50],
            fontSize: 9,
            cellPadding: 5
        },
        columnStyles: {
            0: { halign: 'center', cellWidth: 20 },
            1: { halign: 'left' },
            2: { halign: 'right', fontStyle: 'bold' }
        },
        alternateRowStyles: {
            fillColor: [248, 250, 252]
        },
        margin: { left: 15, right: 15 }
    });

    const finalY = (doc as any).lastAutoTable.finalY + 15;

    // --- Summary Box ---
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    // Expand the box to accommodate more rows
    doc.roundedRect(100, finalY, 95, 42, 2, 2, 'FD');

    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(120, 120, 120);
    doc.text("RINGKASAN FINANSIAL", 105, finalY + 8);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    doc.text("Total Item Periode:", 105, finalY + 15);
    doc.text("Total Pemasukan (Omset):", 105, finalY + 22);
    doc.text("Total Pengeluaran (Bahan):", 105, finalY + 29);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 30, 30);
    doc.text(`${data.length} Baris Data`, 190, finalY + 15, { align: 'right' });
    doc.setTextColor(17, 157, 164); // #119DA4
    doc.text(`+ ${formatCurrency(currentTotal)}`, 190, finalY + 22, { align: 'right' });
    doc.setTextColor(232, 92, 47); // #E85C2F
    doc.text(`- ${formatCurrency(totalPengeluaran)}`, 190, finalY + 29, { align: 'right' });

    // Divider line
    doc.setDrawColor(226, 232, 240);
    doc.line(105, finalY + 33, 190, finalY + 33);

    const isProfit = netProfit >= 0;
    doc.setFontSize(10);
    if (isProfit) {
        doc.setTextColor(5, 150, 105); // Emerald
    } else {
        doc.setTextColor(220, 38, 38); // Red
    }
    doc.text(isProfit ? "KEUNTUNGAN BERSIH:" : "KERUGIAN BERSIH:", 105, finalY + 39);
    doc.setFontSize(11);
    doc.text(`${isProfit ? '+' : '-'} ${formatCurrency(Math.abs(netProfit))}`, 190, finalY + 39, { align: 'right' });

    // --- Footer ---
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
            `Laporan Omset FCSV Apparel | Halaman ${i} dari ${pageCount}`,
            105,
            285,
            { align: "center" }
        );
    }

    const filePeriod = periodText.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_]/g, "");
    doc.save(`Laporan_Omset_FCSV_${filePeriod}.pdf`);
};
