'use client'

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Recycle, ShieldCheck, Truck } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import Image from "next/image"
import Link from "next/link"

const whatsappNumber = '6281354007400'
const whatsappMessage = 'Halo, saya ingin konsultasi tentang aki mobil'
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

interface Slide {
    id: string
    eyebrow: string
    title: string
    subtitle: string
    image: string
    imageAlt: string
    ctaLabel: string
    ctaHref: string
}

const slides: Slide[] = [
    {
        id: "intro",
        eyebrow: "Layanan 24 Jam · Antar Pasang",
        title: "Aki Soak?\nHubungi Kami!",
        subtitle: "Teknisi berpengalaman. Harga transparan. Garansi resmi.",
        image: "https://supabase.arkane.my.id/storage/v1/object/public/aki-mobil-jogja/hero/first_hero.png",
        imageAlt: "Siswanto Aki",
        ctaLabel: "Konsultasi Gratis",
        ctaHref: whatsappUrl,
    },
    {
        id: "kering",
        eyebrow: "Aki Kering · Maintenance Free",
        title: "Bebas\nPerawatan",
        subtitle: "Tanpa isi ulang air aki. Tahan lama 2–3× lebih panjang dari aki konvensional.",
        image: "https://supabase.arkane.my.id/storage/v1/object/public/aki-mobil-jogja/hero/kering.webp",
        imageAlt: "Aki Kering MF",
        ctaLabel: "Lihat Produk",
        ctaHref: "/katalog?q=kering",
    },
    {
        id: "basah",
        eyebrow: "Aki Basah · Paling Ekonomis",
        title: "Harga\nTerjangkau",
        subtitle: "Pilihan paling hemat untuk kendaraan harian. Tersedia di semua tipe.",
        image: "https://supabase.arkane.my.id/storage/v1/object/public/aki-mobil-jogja/hero/basah.webp",
        imageAlt: "Aki Basah",
        ctaLabel: "Lihat Produk",
        ctaHref: "/katalog?q=basah",
    },
    {
        id: "hybrid",
        eyebrow: "Aki Hybrid · Teknologi Terkini",
        title: "Seimbang\nPerforma & Harga",
        subtitle: "Kombinasi teknologi kering & basah. Performa stabil, perawatan minimal.",
        image: "https://supabase.arkane.my.id/storage/v1/object/public/aki-mobil-jogja/hero/hybrid.webp",
        imageAlt: "Aki Hybrid",
        ctaLabel: "Lihat Produk",
        ctaHref: "/katalog?q=hybrid",
    },
]

const AUTOPLAY_MS = 5500

export default function HeroSection() {
    const [current, setCurrent] = useState(0)
    const [direction, setDirection] = useState(1)
    const [paused, setPaused] = useState(false)

    const goTo = useCallback((idx: number, dir?: number) => {
        setDirection(dir ?? (idx > current ? 1 : -1))
        setCurrent(idx)
    }, [current])

    const next = useCallback(() => goTo((current + 1) % slides.length, 1), [current, goTo])
    const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length, -1), [current, goTo])

    useEffect(() => {
        if (paused) return
        const t = setInterval(next, AUTOPLAY_MS)
        return () => clearInterval(t)
    }, [paused, next])

    const slide = slides[current]

    return (
        <section
            className="pt-20 pb-8 lg:pt-24 lg:pb-12 bg-background"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <h1 className="sr-only">
                Toko Aki Mobil Jogja &amp; Bantul 24 Jam — Antar Pasang Gratis, Tukar Tambah, Setrum &amp; Jumper Aki | Siswanto Aki
            </h1>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left Column — Editorial Copy & Actions */}
                    <div className="lg:col-span-6 flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`text-${slide.id}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {/* Eyebrow */}
                                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-4">
                                    {slide.eyebrow}
                                </p>

                                {/* Title */}
                                <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-foreground leading-[1.06] mb-5 whitespace-pre-line">
                                    {slide.title}
                                </h2>

                                {/* Subtitle */}
                                <p className="text-sm lg:text-base text-muted-foreground leading-relaxed mb-7 max-w-md">
                                    {slide.subtitle}
                                </p>

                                {/* Actions */}
                                <div className="flex flex-wrap items-center gap-3">
                                    {slide.id === "intro" ? (
                                        <>
                                            <a
                                                href={slide.ctaHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 h-11 px-5 rounded-md font-semibold text-xs lg:text-sm transition-colors duration-200 bg-neutral-950 hover:bg-neutral-800 text-white active:scale-[0.98]"
                                            >
                                                <FaWhatsapp className="w-4 h-4" />
                                                {slide.ctaLabel}
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </a>
                                            <Link
                                                href="/rekomendasi-aki"
                                                className="inline-flex items-center gap-2 h-11 px-5 rounded-md font-semibold text-xs lg:text-sm transition-colors duration-200 border border-border bg-background hover:bg-muted text-foreground"
                                            >
                                                Rekomendasi Aki
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            <Link
                                                href={slide.ctaHref}
                                                className="inline-flex items-center gap-2 h-11 px-5 rounded-md font-semibold text-xs lg:text-sm transition-colors duration-200 bg-neutral-950 hover:bg-neutral-800 text-white active:scale-[0.98]"
                                            >
                                                {slide.ctaLabel}
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                            <a
                                                href={whatsappUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 h-11 px-5 rounded-md font-semibold text-xs lg:text-sm transition-colors duration-200 border border-border bg-background hover:bg-muted text-foreground"
                                            >
                                                <FaWhatsapp className="w-4 h-4 text-primary" />
                                                Tanya WA
                                            </a>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Micro Trust Strip */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 pt-4 border-t border-border/60 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                                <Truck className="size-3.5 text-foreground/70 shrink-0" />
                                Gratis antar pasang
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Recycle className="size-3.5 text-foreground/70 shrink-0" />
                                Tukar tambah aki
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck className="size-3.5 text-foreground/70 shrink-0" />
                                Garansi resmi
                            </span>
                        </div>
                    </div>

                    {/* Right Column — Transparent Large Product Visual (Desktop Only) */}
                    <div className="hidden lg:block lg:col-span-6">
                        <motion.div
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.1}
                            onDragEnd={(_, info) => {
                                if (info.offset.x > 50) prev()
                                else if (info.offset.x < -50) next()
                            }}
                            className="relative w-full h-[260px] sm:h-[340px] lg:h-[420px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
                        >
                            <AnimatePresence custom={direction} mode="wait">
                                <motion.div
                                    key={`img-${slide.id}`}
                                    custom={direction}
                                    initial={{ opacity: 0, x: direction > 0 ? 24 : -24, scale: 0.96 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: direction > 0 ? -18 : 18, scale: 0.96 }}
                                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                    className="relative w-full h-full"
                                >
                                    <Image
                                        src={slide.image}
                                        alt={slide.imageAlt}
                                        fill
                                        className={`object-contain object-center ${slide.id === "intro" ? "scale-115 sm:scale-120 lg:scale-130" : "scale-105 lg:scale-110"}`}
                                        priority={current === 0}
                                        sizes="(max-width: 1024px) 100vw, 55vw"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>

                        {/* Minimal Slide Indicator Dots Only */}
                        <div className="flex items-center justify-center gap-1.5 pt-3">
                            {slides.map((s, i) => (
                                <button
                                    key={s.id}
                                    onClick={() => goTo(i)}
                                    aria-label={`Slide ${i + 1}`}
                                    className={`rounded-full transition-all duration-300 ${i === current
                                        ? "w-5 h-1.5 bg-foreground"
                                        : "w-1.5 h-1.5 bg-border hover:bg-muted-foreground"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
