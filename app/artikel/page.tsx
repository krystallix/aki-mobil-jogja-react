import { Suspense } from 'react';
import type { Metadata } from 'next';
import HomeLayout from "@/components/layouts/home-layout";
import ArticleList from "@/components/sections/article-list";
import JsonLd from '@/components/json-ld';
import { getArticles } from '@/lib/supabase/data';
import * as motion from "framer-motion/client";

export const metadata: Metadata = {
    title: 'Artikel & Tips Aki Mobil - Panduan Lengkap | Siswanto Aki',
    description: 'Kumpulan artikel informatif seputar perawatan aki mobil, tips otomotif, cara memilih aki yang tepat, dan solusi masalah aki. Update terbaru dari ahlinya.',
    keywords: ['tips aki mobil', 'perawatan aki', 'cara merawat aki', 'artikel otomotif', 'panduan aki mobil'],
    alternates: {
        canonical: 'https://akimobiljogja.com/artikel',
    },
    openGraph: {
        title: 'Artikel & Tips Aki Mobil - Panduan Lengkap',
        description: 'Kumpulan artikel informatif seputar perawatan aki mobil, tips otomotif, dan panduan memilih aki yang tepat untuk kendaraan Anda.',
        url: 'https://akimobiljogja.com/artikel',
        siteName: 'Siswanto Aki',
        images: [{
            url: 'https://akimobiljogja.com/og-artikel.jpg',
            width: 1200,
            height: 630,
            alt: 'Artikel & Tips Siswanto Aki',
        }],
        locale: 'id_ID',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Artikel & Tips Aki Mobil - Panduan Lengkap',
        description: 'Kumpulan artikel informatif seputar perawatan aki mobil dan tips otomotif.',
        images: ['https://akimobiljogja.com/og-artikel.jpg'],
    },
};

export default async function ArtikelPage() {
    const articles = await getArticles(100);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Artikel & Tips Otomotif',
        description: 'Kumpulan artikel informatif seputar perawatan aki mobil.',
        url: 'https://akimobiljogja.com/artikel'
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://akimobiljogja.com'
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Artikel',
                item: 'https://akimobiljogja.com/artikel'
            }
        ]
    };

    return (
        <HomeLayout>
            <JsonLd data={jsonLd} />
            <JsonLd data={breadcrumbJsonLd} />
            <div className="pt-24 pb-8 lg:pt-28 lg:pb-10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-2xl"
                    >
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 text-foreground text-balance leading-[1.08]">
                            Artikel &amp; Tips Terbaru
                        </h1>
                        <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                            Temukan panduan ahli, tips perawatan aki, dan wawasan otomotif terkini untuk menjaga kendaraan Anda tetap prima.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="pb-16 lg:pb-20">
                <Suspense fallback={<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-10 text-sm text-muted-foreground">Memuat artikel...</div>}>
                    <ArticleList initialArticles={articles as any[]} />
                </Suspense>
            </div>
        </HomeLayout>
    );
}