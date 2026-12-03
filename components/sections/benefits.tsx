'use client'

import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// TODO: Ganti dengan ulasan asli dari Google Maps Siswanto Aki
const reviews = [
    {
        name: "Hendra Wijaya",
        date: "2 minggu lalu",
        quote: "Mobil tiba-tiba tidak bisa distarter pagi-pagi. Chat WA jam 6 lewat, tidak sampai 30 menit teknisi sudah datang, dicek dulu alternatornya lalu langsung pasang aki baru.",
    },
    {
        name: "Rina Kusuma",
        date: "1 bulan lalu",
        quote: "Pelayanan ramah dan jelas. Sebelum ganti dijelasin kondisi aki lamanya masih berapa persen, dapat potongan tukar tambah juga jadi jauh lebih hemat.",
    },
    {
        name: "Agus Prasetyo",
        date: "1 bulan lalu",
        quote: "Malam-malam mogok di parkiran, untung Siswanto Aki melayani 24 jam. Pemasangan rapi, kabel dicek semua, dan langsung dapat kartu garansi resmi.",
    },
    {
        name: "Dimas Saputra",
        date: "2 bulan lalu",
        quote: "Enaknya di sini tidak langsung disuruh ganti. Dites dulu tegangannya gratis, dijelasin pilihan merek aki kering yang cocok, harga transparan tanpa biaya tambahan.",
    },
    {
        name: "Yulianto",
        date: "3 bulan lalu",
        quote: "Sudah dua kali langganan ganti aki di sini. Stok merek lengkap, teknisi paham kelistrikan mobil, pengerjaan cepat tidak sampai 15 menit beres.",
    },
    {
        name: "Nadia Putri",
        date: "3 bulan lalu",
        quote: "Respon WA cepat banget dan sangat membantu untuk yang kurang paham soal aki. Dikirim rekomendasi tipe yang pas, teknisi datang ke rumah langsung beres.",
    },
];

const googleMapsUrl = "https://maps.app.goo.gl/D9CgHvefsKVA3dD1A";

export default function BenefitsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const active = reviews[activeIndex];

    const prev = useCallback(() => setActiveIndex((i) => (i - 1 + reviews.length) % reviews.length), []);
    const next = useCallback(() => setActiveIndex((i) => (i + 1) % reviews.length), []);

    useEffect(() => {
        if (paused) return;
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [paused, next]);

    return (
        <section
            className="py-12 lg:py-16 bg-background"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-2">
                            Ulasan Google Maps
                        </p>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                            Apa Kata Mereka?
                        </h2>
                    </div>

                    <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-fit"
                    >
                        <span className="inline-flex items-center gap-1 font-semibold text-foreground tabular-nums">
                            <Star className="size-3.5 fill-foreground text-foreground" />
                            4.9
                        </span>
                        <span>di Google Maps</span>
                        <ArrowUpRight className="size-3.5" />
                    </a>
                </div>

                {/* Single-Focus Editorial Quote */}
                <div className="max-w-4xl">
                    <div className="min-h-[160px] sm:min-h-[180px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.name}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex items-center gap-0.5">
                                        {Array.from({ length: 5 }).map((_, idx) => (
                                            <Star key={idx} className="size-3.5 fill-foreground text-foreground" />
                                        ))}
                                    </div>
                                    <span className="text-xs text-muted-foreground">·</span>
                                    <span className="text-xs text-muted-foreground">{active.date}</span>
                                </div>

                                <blockquote className="text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight text-foreground leading-[1.45]">
                                    &ldquo;{active.quote}&rdquo;
                                </blockquote>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Author + Minimal Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-border/60">
                        <div>
                            <p className="text-sm font-semibold text-foreground">
                                {active.name}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                Ulasan Google Maps
                            </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <span className="text-xs font-mono text-muted-foreground tabular-nums mr-1">
                                {String(activeIndex + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
                            </span>
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Ulasan sebelumnya"
                                className="w-9 h-9 rounded-full border border-border hover:border-foreground text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
                            >
                                <ArrowLeft className="size-4" />
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Ulasan berikutnya"
                                className="w-9 h-9 rounded-full border border-border hover:border-foreground text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
                            >
                                <ArrowRight className="size-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
