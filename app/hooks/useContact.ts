import { useCallback, useEffect, useRef, useState } from "react";
import { FCSV_COMPANY_PROFILE } from "~/hooks/useHome";
import type { ContactFormValues, UseContactReturn } from "~/types/contact";

const INITIAL_FORM: ContactFormValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

const WA_NUMBER = "6285892720034";

export function useContact(): UseContactReturn {
    const [form, setForm] = useState<ContactFormValues>(INITIAL_FORM);
    const [submitted, setSubmitted] = useState(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    const updateField = useCallback(
        <K extends keyof ContactFormValues>(
            field: K,
            value: ContactFormValues[K],
        ) => {
            setForm((prev) => ({ ...prev, [field]: value }));
        },
        [],
    );

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            const trimmedName = form.name.trim();
            const trimmedEmail = form.email.trim();
            const trimmedMessage = form.message.trim();
            if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

            const subjectText = form.subject.trim() || "Tanya FCSV";
            const formattedMsg = `Halo FCSV, saya ${trimmedName} (${trimmedEmail}).\nSubjek: ${subjectText}\n\nPesan:\n${trimmedMessage}`;
            window.open(
                `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(formattedMsg)}`,
                "_blank",
                "noopener,noreferrer",
            );

            setSubmitted(true);
            setForm(INITIAL_FORM);
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
            timerRef.current = window.setTimeout(() => {
                setSubmitted(false);
            }, 5000);
        },
        [form],
    );

    return {
        form,
        submitted,
        companyInfo: {
            contactPersonLabel: FCSV_COMPANY_PROFILE.contactPersonLabel,
            whatsappDisplay: FCSV_COMPANY_PROFILE.whatsappDisplay,
            whatsappHref: FCSV_COMPANY_PROFILE.whatsappHref,
            email: FCSV_COMPANY_PROFILE.email,
            emailHref: FCSV_COMPANY_PROFILE.emailHref,
            operationalHours: FCSV_COMPANY_PROFILE.operationalHours,
            workshopAddress: FCSV_COMPANY_PROFILE.workshopAddress,
        },
        updateField,
        handleSubmit,
    };
}
