import Link from "next/link";
import HomeLayout from "@/components/layouts/home-layout";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const whatsappUrl = `https://wa.me/6281354007400?text=${encodeURIComponent(
    "Halo Siswanto Aki, saya sedang mencari informasi aki mobil."
)}`;

export default function NotFound() {
    return (
        <HomeLayout>
            <section className="min-h-[72dvh] flex items-center justify-center bg-background pt-24 pb-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
                    <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3 tabular-nums">
                        Error 404
                    </p>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mb-4 text-balance">
                        Halaman Tidak Ditemukan
                    </h1>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mx-auto mb-8">
                        Halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau alamat URL yang dimasukkan kurang tepat.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold transition-colors active:scale-[0.98]"
                        >
                            <ArrowLeft className="size-4" />
                            Kembali ke Beranda
                        </Link>
                        <Link
                            href="/katalog"
                            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md border border-border bg-background hover:bg-muted text-foreground text-xs sm:text-sm font-semibold transition-colors active:scale-[0.98]"
                        >
                            Lihat Katalog
                            <ArrowRight className="size-4" />
                        </Link>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md border border-border bg-background hover:bg-muted text-foreground text-xs sm:text-sm font-semibold transition-colors active:scale-[0.98]"
                        >
                            <FaWhatsapp className="size-4" />
                            Tanya WA
                        </a>
                    </div>
                </div>
            </section>
        </HomeLayout>
    );
}
