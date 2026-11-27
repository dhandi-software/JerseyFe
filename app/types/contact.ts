export interface ContactFormValues {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface ContactCompanyInfo {
    contactPersonLabel: string;
    whatsappDisplay: string;
    whatsappHref: string;
    email: string;
    emailHref: string;
    operationalHours: string;
    workshopAddress: string;
}

export interface UseContactReturn {
    form: ContactFormValues;
    submitted: boolean;
    companyInfo: ContactCompanyInfo;
    updateField: <K extends keyof ContactFormValues>(
        field: K,
        value: ContactFormValues[K],
    ) => void;
    handleSubmit: (e: React.FormEvent) => void;
}
