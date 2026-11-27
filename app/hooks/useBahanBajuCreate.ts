import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { adminApi } from "~/api/admin";
import { useAuth } from "~/hooks/useAuth";
import { resolveBahanRouteContext } from "~/hooks/useBahanBaju";
import type {
    BahanBajuToast,
    BahanBajuCreateValidationErrors,
} from "~/types/bahanBaju";

export function useBahanBajuCreate() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const {
        isGudang,
        isDesain,
        basePath: backPath,
        entryBadgeLabel,
        actorRoleLabel,
        actorName,
    } = resolveBahanRouteContext(location.pathname, user);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState<BahanBajuToast | null>(null);
    const [validationErrors, setValidationErrors] =
        useState<BahanBajuCreateValidationErrors>({});

    const [nama, setNama] = useState("");
    const [deskripsi, setDeskripsi] = useState("");
    const [kuantitasKg, setKuantitasKg] = useState<string>("");
    const [rasioKonversi, setRasioKonversi] = useState<string>("2,5");
    const [status, setStatus] = useState("Tersedia");
    const [harga, setHarga] = useState<number | "">("");
    const [hargaBeli, setHargaBeli] = useState<number | "">("");
    const [buktiNota, setBuktiNota] = useState<File | null>(null);
    const [buktiNotaPreview, setBuktiNotaPreview] = useState<string | null>(null);
    const [buktiNotaType, setBuktiNotaType] = useState<string | null>(null);

    const parsedKuantitas = parseFloat(String(kuantitasKg).replace(",", ".")) || 0;
    const parsedRasio = parseFloat(String(rasioKonversi).replace(",", ".")) || 2.5;

    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    useEffect(() => {
        return () => {
            if (redirectTimerRef.current) {
                clearTimeout(redirectTimerRef.current);
            }
        };
    }, []);

    const clearFieldError = (field: keyof BahanBajuCreateValidationErrors) => {
        setValidationErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
        e.target.value = "";
    };

    const handleBuktiNotaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setBuktiNota(file);
            setBuktiNotaType(file.type);
            clearFieldError("buktiNota");
            if (file.type.startsWith("image/")) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setBuktiNotaPreview(reader.result as string);
                };
                reader.readAsDataURL(file);
            } else {
                setBuktiNotaPreview(null);
            }
        }
        e.target.value = "";
    };

    const handleRemoveBuktiNota = () => {
        setBuktiNota(null);
        setBuktiNotaPreview(null);
        setBuktiNotaType(null);
    };

    const handleRemoveImage = () => {
        setImage(null);
        setImagePreview(null);
    };

    const formatThousands = (value: number | string) => {
        if (!value && value !== 0) return "";
        if (value === 0) return "0";
        const num = typeof value === "string" ? value.replace(/[^0-9]/g, "") : value.toString();
        if (!num) return "";
        return new Intl.NumberFormat("id-ID").format(Number(num));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        const errors: BahanBajuCreateValidationErrors = {};
        if (!nama.trim()) errors.nama = "Nama bahan wajib diisi.";
        if (harga === "" || Number(harga) <= 0) errors.harga = "Harga jual harus lebih dari Rp 0.";
        if (hargaBeli === "" || Number(hargaBeli) < 0) errors.hargaBeli = "Harga beli wajib diisi.";
        if (!buktiNota) errors.buktiNota = "Bukti nota pembelian wajib diunggah.";

        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            setToast({ title: "Lengkapi data bahan yang wajib diisi.", variant: "destructive" });
            return;
        }

        setValidationErrors({});
        setIsSubmitting(true);
        try {
            const formData = new FormData();
            formData.append("nama", nama.trim());
            formData.append("deskripsi", deskripsi.trim());
            formData.append("kuantitasKg", String(parsedKuantitas));
            formData.append("rasioKonversi", String(parsedRasio));
            formData.append("status", status);
            formData.append("harga", String(harga));
            formData.append("hargaBeli", String(hargaBeli));
            formData.append("actor", actorRoleLabel);
            if (image) {
                formData.append("image", image);
            }
            if (buktiNota) {
                formData.append("buktiNota", buktiNota);
            }

            await adminApi.createBahanBaju(formData);
            setToast({ title: "Bahan baju berhasil ditambahkan!", variant: "success" });
            redirectTimerRef.current = setTimeout(() => navigate(backPath), 1200);
        } catch (error) {
            console.error(error);
            setToast({ title: "Gagal menyimpan data", variant: "destructive" });
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        isGudang,
        isDesain,
        entryBadgeLabel,
        actorRoleLabel,
        actorName,
        backPath,
        isSubmitting,
        toast,
        setToast,
        validationErrors,
        clearFieldError,
        nama,
        setNama,
        deskripsi,
        setDeskripsi,
        kuantitasKg,
        setKuantitasKg,
        rasioKonversi,
        setRasioKonversi,
        status,
        setStatus,
        harga,
        setHarga,
        hargaBeli,
        setHargaBeli,
        buktiNota,
        buktiNotaPreview,
        buktiNotaType,
        handleBuktiNotaChange,
        handleRemoveBuktiNota,
        image,
        imagePreview,
        handleImageChange,
        handleRemoveImage,
        parsedKuantitas,
        parsedRasio,
        formatThousands,
        handleSubmit,
        navigate,
    };
}
