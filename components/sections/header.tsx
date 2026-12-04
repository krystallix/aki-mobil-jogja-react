'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { FaWhatsapp } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
    { href: '/', label: 'Home' },
    { href: '/katalog', label: 'Katalog' },
    { href: '/artikel', label: 'Artikel' },
    { href: '/rekomendasi-aki', label: 'Rekomendasi Aki' },
    { href: '/tentang-kami', label: 'Tentang Kami' },
]

export default function SiteHeader() {
    const [isOpen, setIsOpen] = React.useState(false)
    const pathname = usePathname()

    const whatsappNumber = '6281354007400'
    const whatsappMessage = 'Halo, saya ingin konsultasi tentang aki mobil'
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

    // Prevent scroll when mobile menu is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    return (
        <>
            <header className={`fixed top-0 inset-x-0 z-50 w-full transition-colors duration-200 ${isOpen ? 'bg-background border-b border-transparent' : 'bg-background/90 backdrop-blur-md border-b border-border'}`}>
                <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className={`flex items-center gap-2.5 group transition-opacity duration-200 ${isOpen ? 'opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto' : 'opacity-100'}`} onClick={() => setIsOpen(false)}>
                        <div className="w-7 h-7 rounded-md bg-neutral-950 text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                            <Image src="/logo-light.svg" alt="Logo" width={15} height={15} className="block" />
                        </div>
                        <span className="font-bold tracking-tight text-foreground text-[15px]">
                            Siswanto Aki
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-7">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-[13px] transition-colors ${isActive ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground font-medium'}`}
                                >
                                    {item.label}
                                </Link>
                            )
                        })}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 h-9 px-4 text-xs font-semibold text-primary-foreground bg-primary hover:bg-primary/90 rounded-md transition-colors active:scale-[0.98]"
                        >
                            <FaWhatsapp className="w-3.5 h-3.5" />
                            Konsultasi Gratis
                        </a>
                    </div>

                    {/* Mobile Toggle Animated Hamburger */}
                    <button
                        className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors z-50 ml-auto"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        <motion.div 
                            className="relative w-5 h-[18px]"
                            animate={isOpen ? "open" : "closed"}
                        >
                            <motion.span
                                className="absolute left-0 top-0 w-5 h-0.5 bg-foreground rounded-full"
                                variants={{
                                    closed: { rotate: 0, y: 0 },
                                    open: { rotate: 45, y: 8 },
                                }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            />
                            <motion.span
                                className="absolute left-0 top-[8px] w-5 h-0.5 bg-foreground rounded-full"
                                variants={{
                                    closed: { opacity: 1, x: 0 },
                                    open: { opacity: 0, x: 10 },
                                }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            />
                            <motion.span
                                className="absolute left-0 top-[16px] w-5 h-0.5 bg-foreground rounded-full"
                                variants={{
                                    closed: { rotate: 0, y: 0 },
                                    open: { rotate: -45, y: -8 },
                                }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            />
                        </motion.div>
                    </button>
                </nav>
            </header>

            {/* Full Screen Mobile Overlay with Framer Motion */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 bg-background flex flex-col md:hidden pt-28 pb-8 px-8"
                    >
                        <div className="flex flex-col flex-1 gap-8 overflow-y-auto">
                            {navItems.map((item, index) => {
                                const isActive = pathname === item.href
                                return (
                                    <motion.div
                                        key={item.href}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        transition={{ duration: 0.4, delay: 0.1 + index * 0.1, ease: "easeOut" }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className={`block text-4xl sm:text-5xl font-bold tracking-tighter transition-colors ${isActive ? 'text-primary' : 'text-foreground hover:text-primary'
                                                }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                )
                            })}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
                            className="mt-auto pt-8"
                        >
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-center gap-3 w-full py-5 text-center text-lg font-bold text-primary-foreground bg-primary hover:bg-primary/90 rounded-full shadow-none hover:scale-[1.02] transition-all"
                            >
                                <FaWhatsapp className="w-6 h-6" />
                                Konsultasi Gratis
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
