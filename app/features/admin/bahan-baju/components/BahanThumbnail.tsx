import { useState, useEffect } from "react";
import { Image as ImageIcon } from "lucide-react";
import { UPLOADS_URL } from "~/api/client";
import { cn } from "~/lib/utils";
import type { BahanThumbnailProps } from "~/types/bahanBaju";

export function BahanThumbnail({
    imageUrl,
    alt,
    size = "md",
    onPreview,
}: BahanThumbnailProps) {
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [imageUrl]);

    const sizeClass = size === "sm" ? "h-20 w-20 rounded-xl" : "h-24 w-24 rounded-2xl";
    const iconClass = size === "sm" ? "h-7 w-7" : "h-8 w-8";

    if (!imageUrl || hasError) {
        return (
            <div
                aria-label={`Belum ada gambar untuk ${alt}`}
                className={cn(
                    sizeClass,
                    "flex shrink-0 items-center justify-center border border-slate-200 bg-slate-100 text-slate-400",
                )}
            >
                <ImageIcon className={cn(iconClass, "opacity-70")} />
            </div>
        );
    }

    const fullUrl = UPLOADS_URL + imageUrl;

    if (onPreview) {
        return (
            <button
                type="button"
                onClick={() => onPreview(fullUrl)}
                aria-label={`Perbesar gambar ${alt}`}
                className={cn(
                    sizeClass,
                    "group/thumb shrink-0 overflow-hidden border border-slate-200 bg-slate-50 shadow-sm transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-zoom-in",
                )}
            >
                <img
                    src={fullUrl}
                    alt={alt}
                    loading="lazy"
                    onError={() => setHasError(true)}
                    className="h-full w-full object-cover"
                />
            </button>
        );
    }

    return (
        <div
            className={cn(
                sizeClass,
                "shrink-0 overflow-hidden border border-slate-200 bg-slate-50 shadow-sm",
            )}
        >
            <img
                src={fullUrl}
                alt={alt}
                loading="lazy"
                onError={() => setHasError(true)}
                className="h-full w-full object-cover"
            />
        </div>
    );
}
