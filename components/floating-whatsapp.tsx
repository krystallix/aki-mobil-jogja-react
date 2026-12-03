"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "6281354007400";
const DEFAULT_MESSAGE =
    "Halo Siswanto Aki, saya mau konsultasi aki mobil / layanan antar pasang 24 jam.";

export default function FloatingWhatsApp() {
    const pathname = usePathname();

    if (
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/login") ||
        pathname.startsWith("/invoice")
    ) {
        return null;
    }

    const isProductDetail = pathname.startsWith("/katalog/product/");
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Konsultasi WhatsApp 24 Jam Siswanto Aki"
            className={`${isProductDetail ? "hidden lg:inline-flex" : "inline-flex"} fixed bottom-5 right-5 z-50 items-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-11 px-4 shadow-sm transition-colors duration-200 active:scale-95`}
        >
            <FaWhatsapp className="w-4 h-4 shrink-0" />
            <span className="text-xs font-semibold whitespace-nowrap">
                Tanya WA 24 Jam
            </span>
        </a>
    );
}
