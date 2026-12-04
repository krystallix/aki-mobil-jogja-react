// components/sections/footer.tsx
'use client'

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FiFacebook } from 'react-icons/fi';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { PiTiktokLogo } from 'react-icons/pi';
import { LiaMapSolid } from 'react-icons/lia';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { fetchArticles, type ArticleData } from '@/lib/supabase/queries';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/katalog', label: 'Katalog' },
    { href: '/rekomendasi-aki', label: 'Rekomendasi Aki' },
    { href: '/artikel', label: 'Artikel' },
    { href: '/tentang-kami', label: 'Tentang Kami' },
    { href: '/invoice', label: 'Cek Invoice' },
];

const whatsappUrl = `https://wa.me/6281354007400?text=${encodeURIComponent('Halo, saya ingin konsultasi tentang aki mobil')}`;

export default function Footer() {
    const [featuredPosts, setFeaturedPosts] = useState<ArticleData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function loadArticles() {
            try {
                const articles = await fetchArticles({
                    status: 'published',
                    limit: 3
                });

                if (isMounted) {
                    setFeaturedPosts(articles);
                    setIsLoading(false);
                }
            } catch (error) {
                console.error('Failed to load articles:', error);
                if (isMounted) {
                    setFeaturedPosts([]);
                    setIsLoading(false);
                }
            }
        }

        loadArticles();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <footer className="bg-neutral-950 text-white/60 pt-10 pb-8 lg:pt-14 lg:pb-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 lg:pb-10 border-b border-white/10">
                    {/* Brand & Primary CTA */}
                    <div className="lg:col-span-4 space-y-5">
                        <div className="flex items-center gap-2.5 text-white">
                            <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center shrink-0">
                                <Image src="/logo.svg" alt="Logo" width={16} height={16} className="block" />
                            </div>
                            <span className="text-base font-bold tracking-tight">Siswanto Aki</span>
                        </div>

                        <p className="text-xs leading-relaxed text-white/55 max-w-xs">
                            Kanggotan No. 21, Pleret, Bantul, Yogyakarta 55791. Layanan antar pasang aki 24 jam dengan teknisi profesional.
                        </p>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold transition-colors"
                        >
                            <FaWhatsapp className="w-3.5 h-3.5" />
                            Konsultasi Gratis
                        </a>

                        <div className="flex items-center gap-2 pt-1">
                            <a
                                href="https://www.facebook.com/people/Reparasi-Dan-Tukar-Tambah-Aki-Bp-Siswanto/61551816056838/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook Siswanto Aki"
                                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                            >
                                <FiFacebook size={15} />
                            </a>
                            <a
                                href="https://www.instagram.com/siswantoaki.jogja"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram Siswanto Aki"
                                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                            >
                                <FaInstagram size={15} />
                            </a>
                            <a
                                href="https://tiktok.com/@akimobiljogja"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok Siswanto Aki"
                                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                            >
                                <PiTiktokLogo size={15} />
                            </a>
                            <a
                                href="https://maps.app.goo.gl/D9CgHvefsKVA3dD1A"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Google Maps Lokasi Siswanto Aki"
                                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                            >
                                <LiaMapSolid size={15} />
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 mb-4">
                            Navigasi
                        </h3>
                        <ul className="space-y-2.5 text-xs">
                            {navLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-white/65 hover:text-white transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-3">
                        <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 mb-4">
                            Informasi
                        </h3>
                        <div className="space-y-3 text-xs text-white/65">
                            <div className="flex items-start gap-2.5">
                                <Phone className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/45" />
                                <span className="tabular-nums text-white font-medium">081354007400 / 088227968449</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Mail className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/45" />
                                <span>info@akimobiljogja.com</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/45" />
                                <p className="leading-relaxed">
                                    Kanggotan No. 21, Pleret, Bantul<br />
                                    Yogyakarta 55791
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/45" />
                                <div>
                                    <p>Senin - Sabtu: 00.00 - 00.00 WIB</p>
                                    <p>Minggu: 00.00 - 00.00 WIB</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Featured Articles */}
                    <div className="lg:col-span-3">
                        <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 mb-4">
                            Artikel Pilihan
                        </h3>
                        <div className="flex flex-col divide-y divide-white/10">
                            {isLoading ? (
                                <p className="text-white/40 text-xs py-2">Memuat artikel...</p>
                            ) : featuredPosts.length > 0 ? (
                                featuredPosts.map((post) => (
                                    <Link
                                        key={post.id}
                                        href={`/artikel/${post.slug}`}
                                        className="group py-2.5 first:pt-0 last:pb-0 flex items-center gap-3"
                                    >
                                        <div className="relative w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-white/10 border border-white/10">
                                            {post.featured_image ? (
                                                <Image
                                                    src={post.featured_image}
                                                    alt={post.title}
                                                    fill
                                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-white/5" />
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <span className="text-[10px] text-white/40 uppercase tracking-wider block mb-0.5">
                                                {post.kategori?.trim() || 'Umum'}
                                            </span>
                                            <h4 className="text-white/80 group-hover:text-white font-medium text-xs leading-snug line-clamp-2 transition-colors">
                                                {post.title}
                                            </h4>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <p className="text-white/40 text-xs py-2">Belum ada artikel tersedia.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
                    <p>© {new Date().getFullYear()} Siswanto Aki. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <Link href="/kebijakan-pengembalian" className="hover:text-white transition-colors">
                            Kebijakan Pengembalian
                        </Link>
                        <span className="text-white/20">·</span>
                        <span>
                            Dibuat oleh{' '}
                            <a
                                href="https://instagram.com/risewise.dev"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/65 hover:text-white transition-colors underline underline-offset-4 decoration-white/20"
                            >
                                risewise.dev
                            </a>
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
