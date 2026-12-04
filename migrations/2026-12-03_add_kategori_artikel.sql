-- ============================================================
-- Migration: Tambah kolom kategori pada tabel artikel
-- Tanggal   : 2026-12-03
-- Tujuan    : Mendukung pengelompokan artikel di dashboard & website
-- ============================================================

-- 1. Kolom kategori
ALTER TABLE public.artikel
    ADD COLUMN IF NOT EXISTS kategori text DEFAULT 'Umum';

-- 2. Index untuk filter kategori
CREATE INDEX IF NOT EXISTS idx_artikel_kategori ON public.artikel (kategori);

-- 3. (Opsional) Index gabungan untuk listing per kategori + urutan terbit
CREATE INDEX IF NOT EXISTS idx_artikel_kategori_published
    ON public.artikel (kategori, published_at DESC);


-- ============================================================
-- SEED KATEGORI
-- Diselaraskan dengan preset di dashboard:
--   Tips Perawatan | Panduan Memilih Aki | Masalah & Solusi | Berita Otomotif
-- ============================================================

-- Panduan Memilih Aki (4)
UPDATE public.artikel SET kategori = 'Panduan Memilih Aki', updated_at = now()
 WHERE slug IN (
   'panduan-ampere-aki-mobil-avanza-brio-sigra-innova',
   'aki-vespa-matic-sprint-primavera-lx-125',
   'kenali-perbedaan-spesifikasi-aki-jis-vs-din',
   'cara-memilih-aki-mobil-panduan-lengkap-2026'
 );

-- Tips Perawatan (4)
UPDATE public.artikel SET kategori = 'Tips Perawatan', updated_at = now()
 WHERE slug IN (
   'cara-merawat-aki-mobil-2026',
   'urutan-pasang-aki-yang-benar-dan-aman',
   'waktu-tepat-ganti-aki',
   'persiapan-aki-mobil-jelang-mudik-lebaran-2026-checklist-lengkap-agar-tidak-mogok-di-jalan'
 );

-- Masalah & Solusi (3)
UPDATE public.artikel SET kategori = 'Masalah & Solusi', updated_at = now()
 WHERE slug IN (
   'apakah-aki-kering-soak-bisa-dicas',
   'mobil-susah-distarter-pagi-hari-apakah-aki-atau-masalah-lain',
   'sepeda-listrik-mati-lama-tidak-dipakai'
 );

-- Berita Otomotif (1)
UPDATE public.artikel SET kategori = 'Berita Otomotif', updated_at = now()
 WHERE slug IN (
   'kenapa-harga-aki-mobil-listrik-bisa-lebih-mahal-dari-aki-biasa'
 );


-- ============================================================
-- VERIFIKASI
-- ============================================================
-- Cek distribusi kategori:
--   SELECT kategori, count(*) FROM public.artikel GROUP BY kategori ORDER BY 2 DESC;
--
-- Cek artikel yang masih default:
--   SELECT slug, kategori FROM public.artikel WHERE kategori = 'Umum' OR kategori IS NULL;
