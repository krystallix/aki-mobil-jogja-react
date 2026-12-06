"use client"
import { MessageCircle, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatAmpere, formatGaransi } from "@/lib/utils";

type Specification = {
    kapasitas: string;
    voltase: string;
    polaritas?: string | null;
};

interface ProductCardProps {
    product: {
        id: string;
        slug: string;
        nama: string;
        kategori: string;
        merek: string;
        tipe: string;
        harga_jual: number;
        harga_tukar?: number;
        stok: number;
        garansi?: string;
        gambar?: string;
        kondisi: string;
        specifications: Specification[];
        applications?: { nama_mobil: string }[];
    };
    onAddToCart?: (productId: string) => void;
}

export default function ProductCard({ product }: ProductCardProps) {
    const handleWhatsApp = () => {
        const message = `Halo Siswanto Aki, saya mau cek harga tukar tambah & stok untuk:\n${product.nama}`;
        const whatsappNumber = "6281354007400";
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const ampere = formatAmpere(product.specifications[0]?.kapasitas);
    const garansi = formatGaransi(product.garansi);
    const compatibility =
        product.applications && product.applications.length > 0
            ? product.applications.map((app) => app.nama_mobil).join(", ")
            : null;

    return (
        <div className="group relative bg-background rounded-2xl border border-border/80 hover:border-foreground/30 transition-colors duration-200 overflow-hidden flex flex-col h-full">
            <Link href={`/katalog/product/${product.slug}`} className="absolute inset-0 z-10">
                <span className="sr-only">Lihat detail {product.nama}</span>
            </Link>

            {/* Studio Backdrop Image Stage */}
            <div
                className="relative h-48 lg:h-52 bg-cover bg-center p-6 flex items-center justify-center overflow-hidden"
                style={{ backgroundImage: "url('/product-studio-bg.svg')" }}
            >
                {product.merek && (
                    <span className="absolute top-3 right-3 z-20 rounded-full bg-background/90 backdrop-blur-sm border border-border/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                        {product.merek}
                    </span>
                )}
                {product.gambar && (
                    <Image
                        src={product.gambar}
                        alt={product.nama}
                        fill
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 280px"
                        className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
                    />
                )}
            </div>

            {/* Card Body */}
            <div className="p-4 lg:p-5 flex flex-col flex-1 relative z-20 pointer-events-none">
                <div className="flex-1">
                    <h3
                        className="text-base lg:text-[17px] font-bold text-foreground line-clamp-1 leading-snug"
                        title={product.nama}
                    >
                        {product.nama}
                    </h3>

                    {(ampere || garansi) && (
                        <div className="flex items-center gap-3 text-xs font-normal text-muted-foreground mt-1.5">
                            {ampere && (
                                <span className="inline-flex items-center gap-1 tabular-nums">
                                    <Zap className="size-3.5 text-muted-foreground shrink-0" />
                                    {ampere}
                                </span>
                            )}
                            {garansi && (
                                <span className="inline-flex items-center gap-1">
                                    <ShieldCheck className="size-3.5 text-muted-foreground shrink-0" />
                                    {garansi}
                                </span>
                            )}
                        </div>
                    )}

                    {compatibility && (
                        <p className="text-xs font-normal text-muted-foreground/80 line-clamp-1 mt-1.5" title={compatibility}>
                            {compatibility}
                        </p>
                    )}
                </div>

                <div className="mt-4 pt-3.5 border-t border-border/70">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            handleWhatsApp();
                        }}
                        className="pointer-events-auto relative z-30 w-full h-10 rounded-lg border border-border bg-background hover:bg-neutral-950 hover:text-white hover:border-neutral-950 text-foreground text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
                    >
                        <MessageCircle className="size-3.5 shrink-0" />
                        Cek Harga &amp; Stok via WhatsApp
                    </button>
                </div>
            </div>
        </div>
    );
}
