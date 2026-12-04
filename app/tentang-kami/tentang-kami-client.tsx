"use client"

import {
    Users,
    ShieldCheck,
    Wrench,
    ArrowRight,
    Leaf,
    MapPin,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import HomeLayout from "@/components/layouts/home-layout";
import { motion } from "framer-motion";
import JsonLd from "@/components/json-ld";
import Link from "next/link";
import Image from "next/image";

const values = [
    {
        num: "01",
        icon: Wrench,
        title: "Keahlian Servis",
        description: "Dimulai dari servis aki sejak 2000, keahlian teknis adalah fondasi kami.",
    },
    {
        num: "02",
        icon: Leaf,
        title: "Berkelanjutan",
        description: "Kami percaya tidak ada yang harus terbuang, setiap aki bisa diselamatkan.",
    },
    {
        num: "03",
        icon: ShieldCheck,
        title: "Kualitas Terjamin",
        description: "Aki bekas maupun baru telah melalui quality control ketat.",
    },
    {
        num: "04",
        icon: Users,
        title: "Kepercayaan Pelanggan",
        description: "Lebih dari 2 dekade membangun kepercayaan melalui kualitas dan kejujuran.",
    },
];

const milestones = [
    { year: "2000", event: "Memulai usaha dari servis aki yang masih bisa diselamatkan." },
    { year: "2001", event: "Mulai menjual aki bekas berkualitas hasil servis sendiri." },
    { year: "2010", event: "Menambah stok aki baru untuk melengkapi kebutuhan pelanggan." },
    { year: "2015", event: "Memperluas jaringan dan meningkatkan kapasitas servis." },
    { year: "2026", event: "Tetap setia pada prinsip awal dengan pelayanan yang lebih baik." },
];

const stats = [
    { number: "26+", label: "Tahun Pengalaman" },
    { number: "Ribuan", label: "Aki Terselamatkan" },
    { number: "2 Dekade", label: "Berdiri" },
    { number: "100%", label: "Komitmen Kualitas" },
];

export default function TentangKamiClient() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'Tentang Kami',
        description: 'Kami adalah bengkel dan toko aki mobil terpercaya di Jogja sejak 2000.',
        url: 'https://akimobiljogja.com/tentang-kami',
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://akimobiljogja.com',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Tentang Kami',
                item: 'https://akimobiljogja.com/tentang-kami',
            },
        ],
    };

    return (
        <HomeLayout>
            <JsonLd data={jsonLd} />
            <JsonLd data={breadcrumbJsonLd} />

            <div className="bg-background pt-24 pb-14 lg:pt-28 lg:pb-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-14 lg:space-y-20">

                    {/* Editorial Intro + Stats */}
                    <section className="space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                className="lg:col-span-7"
                            >
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.08] mb-4">
                                    Tentang Kami
                                </h1>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                                    Dari servis aki hingga menjadi solusi terpercaya Anda. Membangun kepercayaan melalui kualitas dan kejujuran selama lebih dari dua dekade.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-4"
                            >
                                {stats.map((stat) => (
                                    <div key={stat.label}>
                                        <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground tabular-nums">
                                            {stat.number}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Wide Workshop Photo */}
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="space-y-2.5"
                        >
                            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-muted">
                                <Image
                                    src="/about.webp"
                                    alt="Bengkel Servis Aki Siswanto Aki"
                                    fill
                                    priority
                                    className="object-cover"
                                    sizes="(max-width: 1280px) 100vw, 1152px"
                                />
                            </div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>Bengkel Servis Aki Kami</span>
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="size-3.5 shrink-0" />
                                    Pleret, Bantul, Yogyakarta
                                </span>
                            </div>
                        </motion.div>
                    </section>

                    {/* Cerita Kami + Visi & Misi */}
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        <div className="lg:col-span-7 space-y-4">
                            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                                Cerita Kami
                            </h2>
                            <div className="space-y-4 text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
                                <p>
                                    Perjalanan kami dimulai pada tahun 2000 dengan keyakinan sederhana bahwa tidak ada yang harus terbuang percuma. Alih-alih langsung terjun ke dunia perdagangan, kami memulai dari yang paling dasar, yaitu servis aki.
                                </p>
                                <p>
                                    Waktu itu, banyak aki dibuang begitu saja padahal masih bisa diselamatkan. Kami melihat peluang di sana. Dengan keahlian teknis dan ketekunan, kami memperbaiki aki-aki tersebut dan menjualnya sebagai aki bekas berkualitas. Respon pasar sangat positif dan dari sinilah fondasi bisnis kami terbangun.
                                </p>
                                <p>
                                    Seiring waktu, kami mulai menyediakan stok aki baru untuk melengkapi kebutuhan pelanggan. Lebih dari dua dekade kemudian, kami tetap setia pada prinsip awal, memberikan solusi terbaik dengan kualitas terjamin dan harga kompetitif.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-5 rounded-2xl bg-neutral-50 p-6 sm:p-8 space-y-6">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">
                                    Visi Kami
                                </p>
                                <p className="text-sm sm:text-[15px] font-medium text-foreground leading-relaxed">
                                    Menjadi solusi aki terbaik yang mengedepankan keberlanjutan, kualitas, dan kepercayaan pelanggan di setiap layanan kami.
                                </p>
                            </div>

                            <div className="pt-6 border-t border-border/70">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">
                                    Misi Kami
                                </p>
                                <p className="text-sm sm:text-[15px] font-medium text-foreground leading-relaxed">
                                    Menyediakan aki bekas berkualitas dan aki baru dengan servis terbaik, harga kompetitif, serta komitmen menyelamatkan aki yang masih layak pakai.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Nilai-Nilai Kami */}
                    <section className="space-y-8">
                        <div className="max-w-xl">
                            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                                Nilai-Nilai Kami
                            </h2>
                            <p className="text-sm text-muted-foreground mt-1.5">
                                Prinsip yang kami pegang teguh sejak awal berdiri hingga sekarang.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                            {values.map((value) => (
                                <div key={value.num} className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <value.icon className="size-5 text-foreground" strokeWidth={1.6} />
                                        <span className="text-xs font-mono text-muted-foreground tabular-nums">
                                            {value.num}
                                        </span>
                                    </div>
                                    <h3 className="text-sm sm:text-[15px] font-bold text-foreground">
                                        {value.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Perjalanan Kami — Clean Tabular Timeline */}
                    <section className="rounded-2xl bg-neutral-50 p-6 sm:p-8 lg:p-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                            <div className="lg:col-span-4">
                                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                                    Perjalanan Kami
                                </h2>
                                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                                    Dari servis sederhana hingga solusi lengkap kebutuhan aki Anda.
                                </p>
                            </div>

                            <div className="lg:col-span-8 divide-y divide-border/70">
                                {milestones.map((milestone) => (
                                    <div
                                        key={milestone.year}
                                        className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8"
                                    >
                                        <span className="text-sm font-mono font-bold text-foreground tabular-nums w-16 shrink-0">
                                            {milestone.year}
                                        </span>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {milestone.event}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Compact Dark CTA */}
                    <section>
                        <div className="rounded-2xl bg-neutral-950 text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="max-w-xl">
                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                                    Butuh Aki Berkualitas atau Servis Aki?
                                </h2>
                                <p className="text-xs sm:text-sm text-white/60 mt-2 leading-relaxed">
                                    Kami siap membantu dengan pengalaman lebih dari 2 dekade dalam servis dan penjualan aki. Konsultasi gratis untuk semua jenis kendaraan.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <Link
                                    href="/katalog"
                                    className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md bg-white hover:bg-neutral-200 text-neutral-950 font-semibold text-xs sm:text-sm transition-colors active:scale-[0.98]"
                                >
                                    Lihat Katalog
                                    <ArrowRight className="size-4" />
                                </Link>
                                <a
                                    href="https://wa.me/6281354007400"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md border border-white/20 text-white hover:bg-white/10 font-semibold text-xs sm:text-sm transition-colors active:scale-[0.98]"
                                >
                                    <FaWhatsapp className="size-4" />
                                    Hubungi Kami
                                </a>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
        </HomeLayout>
    );
}
