# Skema Database — Siswanto Aki (`akimobiljogja-react`)

Dokumentasi skema database PostgreSQL (Supabase) yang digunakan pada proyek **Siswanto Aki**.  
Database terdiri dari **12 tabel utama**, **1 database view (`v_battery_recommendations`)**, dan **1 Supabase Storage bucket (`aki-mobil-jogja`)**.

---

## Ringkasan Modul

| Modul | Tabel / View | Fungsi |
| :--- | :--- | :--- |
| **Katalog Produk** | `products`, `specifications`, `applications` | Master data produk aki, spesifikasi teknis (1:1), dan daftar kecocokan mobil (1:N) |
| **POS, Transaksi & CRM** | `customers`, `transactions`, `transaction_items`, `aki_lama` | Data pelanggan, nota/invoice transaksi, rincian item, follow-up CRM, dan stok aki bekas tukar tambah |
| **Rekomendasi Aki** | `brands`, `vehicles`, `battery_types`, `vehicle_battery_applications`, `v_battery_recommendations` *(view)* | Basis data rekomendasi aki per merek & model kendaraan (Standard, Upgrade, Calcium Upgrade) |
| **Blog & Artikel** | `artikel` | Konten artikel SEO, tag, status publikasi, dan view counter |
| **Storage** | Bucket `aki-mobil-jogja` | Penyimpanan gambar produk, banner hero, dan gambar artikel |

---

## Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    products ||--o| specifications : "has 1:1"
    products ||--o{ applications : "fits 1:N"
    products ||--o{ transaction_items : "sold in"

    customers ||--o{ transactions : "places"
    transactions ||--o{ transaction_items : "contains"
    transactions ||--o{ aki_lama : "generates trade-in"

    brands ||--o{ vehicles : "manufactures"
    vehicles ||--o{ vehicle_battery_applications : "recommends"
    battery_types ||--o{ vehicle_battery_applications : "mapped to"

    products {
        text id PK "Default BAT001"
        text nama
        text kategori
        text merek
        text tipe
        bigint harga_modal
        bigint harga_tukar
        bigint harga_jual
        int stok
        text garansi
        text gambar
        text kondisi
        timestamptz created_at
        timestamptz updated_at
    }

    specifications {
        bigint id PK
        text product_id FK "UNIQUE"
        text kapasitas
        text voltase
        int panjang
        int lebar
        int tinggi
        text satuan_ukuran
        numeric berat
        text polaritas
        timestamptz created_at
    }

    applications {
        bigint id PK
        text product_id FK
        text nama_mobil
        timestamptz created_at
    }

    customers {
        uuid id PK
        text nama
        text no_hp
        text alamat
        text kota
        int total_pembelian
        bigint total_nilai_pembelian
        timestamptz pertama_beli
        timestamptz terakhir_beli
        timestamptz created_at
        timestamptz updated_at
    }

    transactions {
        text id PK "Default INV-YYYY-0001"
        uuid customer_id FK
        text customer_nama
        text customer_no_hp
        text customer_alamat
        text tipe "jual | beli | tukar_tambah"
        text status "draft | paid | cancelled"
        bigint subtotal
        bigint diskon
        bigint total
        text catatan
        text dibuat_oleh
        timestamptz paid_at
        timestamptz crm_follow_up_at
        timestamptz created_at
        timestamptz updated_at
    }

    transaction_items {
        bigint id PK
        text transaction_id FK
        text product_id FK
        text nama_produk
        text merek
        text tipe_produk
        int qty
        bigint harga_modal
        bigint harga_jual
        bigint harga_tukar
        bigint subtotal
        text garansi
        text kondisi
        numeric nilai_aki_lama
        timestamptz created_at
    }

    aki_lama {
        uuid id PK
        text transaction_id FK
        text keterangan
        bigint nilai
        text status "belum_dijual | terjual"
        timestamptz created_at
        timestamptz updated_at
    }

    brands {
        uuid id PK
        text name "UNIQUE"
        timestamptz created_at
    }

    vehicles {
        uuid id PK
        uuid brand_id FK
        text model
        int year_start
        int year_end
        timestamptz created_at
    }

    battery_types {
        uuid id PK
        text code "UNIQUE"
        text category
        int capacity_20hr
        timestamptz created_at
    }

    vehicle_battery_applications {
        uuid id PK
        uuid vehicle_id FK
        text application_type "STANDARD | UPGRADE | CALCIUM_UPGRADE"
        uuid battery_type_id FK
        text notes
        timestamptz created_at
    }

    artikel {
        uuid id PK
        text title
        text slug "UNIQUE"
        text content
        text excerpt
        text featured_image
        text[] tags
        text status "draft | published | archived"
        int view_count
        timestamptz published_at
        timestamptz created_at
        timestamptz updated_at
    }
```

---

## Detail Tabel

### 1. Modul Katalog Produk

#### `public.products`
Menyimpan master produk aki yang ditampilkan di katalog publik dan dikelola di dashboard.

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `text` | NO | `'BAT' \|\| lpad(nextval('products_seq')::text, 3, '0')` | **Primary Key** (contoh: `BAT001`) |
| `nama` | `text` | NO | — | Nama lengkap produk |
| `kategori` | `text` | NO | — | Kategori aki (mis. Aki Kering, Aki Basah, Aki Hybrid) |
| `merek` | `text` | NO | — | Merek aki (GS Astra, Yuasa, Incoe, Amaron, dll.) |
| `tipe` | `text` | NO | — | Tipe / kode aki (mis. NS40ZL, N50Z) |
| `harga_modal` | `bigint` | NO | — | Harga modal / beli (Rupiah) |
| `harga_tukar` | `bigint` | YES | — | Harga tukar tambah dengan aki lama (Rupiah) |
| `harga_jual` | `bigint` | NO | — | Harga jual normal tanpa tukar tambah (Rupiah) |
| `stok` | `integer` | NO | `10` | Jumlah stok tersedia |
| `garansi` | `text` | YES | — | Lama garansi (mis. `6 Bulan`, `12 Bulan`) |
| `gambar` | `text` | YES | — | URL gambar produk (Supabase Storage) |
| `kondisi` | `text` | YES | `'baru'` | Kondisi produk (`baru` / `bekas`) |
| `created_at` | `timestamptz` | NO | `timezone('utc', now())` | Waktu dibuat |
| `updated_at` | `timestamptz` | NO | `timezone('utc', now())` | Waktu terakhir diperbarui |

#### `public.specifications`
Spesifikasi teknis tiap produk (relasi **1:1** dengan `products`).

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | `nextval('specifications_id_seq')` | **Primary Key** |
| `product_id` | `text` | NO | — | **FK → `products(id)`**, `UNIQUE` |
| `kapasitas` | `text` | NO | — | Kapasitas Ampere-hour (mis. `45 Ah`) |
| `voltase` | `text` | NO | — | Tegangan (mis. `12V`) |
| `panjang` | `integer` | YES | — | Panjang fisik |
| `lebar` | `integer` | YES | — | Lebar fisik |
| `tinggi` | `integer` | YES | — | Tinggi fisik |
| `satuan_ukuran` | `text` | YES | `'mm'` | Satuan dimensi |
| `berat` | `numeric` | YES | — | Berat aki (kg) |
| `polaritas` | `text` | YES | — | Posisi terminal/polaritas (mis. `L`, `R`) |
| `created_at` | `timestamptz` | NO | `timezone('utc', now())` | Waktu dibuat |

#### `public.applications`
Daftar kendaraan yang kompatibel dengan produk tertentu (relasi **1:N** dengan `products`).

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | `nextval('applications_id_seq')` | **Primary Key** |
| `product_id` | `text` | NO | — | **FK → `products(id)`** |
| `nama_mobil` | `text` | NO | — | Nama model mobil yang cocok |
| `created_at` | `timestamptz` | NO | `timezone('utc', now())` | Waktu dibuat |

---

### 2. Modul POS, Transaksi & CRM

#### `public.customers`
Data pelanggan beserta ringkasan riwayat pembelian.

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `gen_random_uuid()` | **Primary Key** |
| `nama` | `text` | NO | — | Nama pelanggan |
| `no_hp` | `text` | YES | — | Nomor HP / WhatsApp |
| `alamat` | `text` | YES | — | Alamat lengkap |
| `kota` | `text` | YES | — | Kota / kabupaten |
| `total_pembelian` | `integer` | NO | `0` | Total jumlah transaksi |
| `total_nilai_pembelian` | `bigint` | NO | `0` | Akumulasi nilai transaksi (Rupiah) |
| `pertama_beli` | `timestamptz` | YES | — | Tanggal transaksi pertama |
| `terakhir_beli` | `timestamptz` | YES | — | Tanggal transaksi terakhir |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |
| `updated_at` | `timestamptz` | YES | `now()` | Waktu diperbarui |

#### `public.transactions`
Header transaksi POS dan invoice pelanggan (diakses juga di `/invoice/[id]`).

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `text` | NO | `'INV-' \|\| to_char(now(), 'YYYY') \|\| '-' \|\| lpad(nextval('transactions_seq')::text, 4, '0')` | **Primary Key** (contoh: `INV-2026-0001`) |
| `customer_id` | `uuid` | YES | — | **FK → `customers(id)`** |
| `customer_nama` | `text` | NO | — | Snapshot nama pelanggan |
| `customer_no_hp` | `text` | YES | — | Snapshot nomor HP pelanggan |
| `customer_alamat` | `text` | YES | — | Snapshot alamat pelanggan |
| `tipe` | `text` | NO | `'jual'` | `CHECK (tipe IN ('jual', 'beli', 'tukar_tambah'))` |
| `status` | `text` | NO | `'draft'` | `CHECK (status IN ('draft', 'paid', 'cancelled'))` |
| `subtotal` | `bigint` | NO | `0` | Total sebelum diskon |
| `diskon` | `bigint` | NO | `0` | Potongan harga |
| `total` | `bigint` | NO | `0` | Total akhir yang dibayarkan |
| `catatan` | `text` | YES | — | Catatan transaksi (termasuk `Ongkir: Rp ...` bila ada) |
| `dibuat_oleh` | `text` | YES | — | Admin / petugas pembuat transaksi |
| `paid_at` | `timestamptz` | YES | — | Waktu pelunasan (acuan hitung masa garansi) |
| `crm_follow_up_at` | `timestamptz` | YES | — | *(Opsional di DB)* Waktu terakhir follow-up CRM WhatsApp |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |
| `updated_at` | `timestamptz` | YES | `now()` | Waktu diperbarui |

#### `public.transaction_items`
Detail item produk pada setiap transaksi.

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | `nextval('transaction_items_id_seq')` | **Primary Key** |
| `transaction_id` | `text` | NO | — | **FK → `transactions(id)`** |
| `product_id` | `text` | NO | — | **FK → `products(id)`** |
| `nama_produk` | `text` | NO | — | Snapshot nama produk |
| `merek` | `text` | NO | — | Snapshot merek produk |
| `tipe_produk` | `text` | NO | — | Snapshot tipe produk |
| `qty` | `integer` | NO | `1` | Jumlah unit |
| `harga_modal` | `bigint` | NO | — | Snapshot harga modal |
| `harga_jual` | `bigint` | NO | — | Snapshot harga jual |
| `harga_tukar` | `bigint` | YES | — | Snapshot harga tukar tambah |
| `subtotal` | `bigint` | NO | — | Subtotal item |
| `garansi` | `text` | YES | — | Snapshot garansi item |
| `kondisi` | `text` | YES | `'baru'` | Kondisi unit (`baru` / `bekas`) |
| `nilai_aki_lama` | `numeric` | YES | `0` | Nilai potongan/valuasi aki lama pada tukar tambah |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |

#### `public.aki_lama`
Catatan stok & valuasi aki bekas hasil tukar tambah atau input manual.

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `gen_random_uuid()` | **Primary Key** |
| `transaction_id` | `text` | YES | — | **FK → `transactions(id)`** (opsional bila input manual) |
| `keterangan` | `text` | NO | — | Deskripsi aki bekas |
| `nilai` | `bigint` | NO | `0` | Nilai / harga aki bekas (Rupiah) |
| `status` | `text` | NO | `'belum_dijual'` | `CHECK (status IN ('belum_dijual', 'terjual'))` |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |
| `updated_at` | `timestamptz` | YES | `now()` | Waktu diperbarui |

---

### 3. Modul Rekomendasi Aki Kendaraan

#### `public.brands`
| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `uuid_generate_v4()` | **Primary Key** |
| `name` | `text` | NO | — | Nama merek mobil (`UNIQUE`) |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |

#### `public.vehicles`
| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `uuid_generate_v4()` | **Primary Key** |
| `brand_id` | `uuid` | NO | — | **FK → `brands(id)`** |
| `model` | `text` | NO | — | Nama model mobil |
| `year_start` | `integer` | YES | — | Tahun produksi awal |
| `year_end` | `integer` | YES | — | Tahun produksi akhir |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |

#### `public.battery_types`
| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `uuid_generate_v4()` | **Primary Key** |
| `code` | `text` | NO | — | Kode standar aki (`UNIQUE`, mis. `NS40ZL`, `55D23L`) |
| `category` | `text` | YES | — | Kategori aki |
| `capacity_20hr` | `integer` | YES | — | Kapasitas (Ah) |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |

#### `public.vehicle_battery_applications`
Tabel pemetaan rekomendasi aki untuk setiap model kendaraan.

| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `uuid_generate_v4()` | **Primary Key** |
| `vehicle_id` | `uuid` | NO | — | **FK → `vehicles(id)`** |
| `application_type` | `text` | NO | — | `CHECK (application_type IN ('STANDARD', 'UPGRADE', 'CALCIUM_UPGRADE'))` |
| `battery_type_id` | `uuid` | YES | — | **FK → `battery_types(id)`** |
| `notes` | `text` | YES | — | Catatan tambahan |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |

#### View: `public.v_battery_recommendations`
View agregasi yang di-query langsung oleh halaman `/rekomendasi-aki`, menggabungkan `brands`, `vehicles`, `vehicle_battery_applications`, dan `battery_types` menjadi baris datar per model kendaraan:

| Kolom View | Tipe | Keterangan |
| :--- | :--- | :--- |
| `brand` | `text` | Nama merek mobil |
| `model` | `text` | Nama model mobil |
| `year_start` | `integer` | Tahun mulai |
| `year_end` | `integer` | Tahun akhir |
| `std_battery` | `text` | Kode aki tipe `STANDARD` |
| `std_capacity_ah` | `integer` | Kapasitas (Ah) tipe `STANDARD` |
| `upgrade_battery` | `text` | Kode aki tipe `UPGRADE` |
| `upgrade_capacity_ah` | `integer` | Kapasitas (Ah) tipe `UPGRADE` |
| `calcium_battery` | `text` | Kode aki tipe `CALCIUM_UPGRADE` |
| `calcium_capacity_ah` | `integer` | Kapasitas (Ah) tipe `CALCIUM_UPGRADE` |

---

### 4. Modul Artikel & Blog

#### `public.artikel`
| Kolom | Tipe | Nullable | Default | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `uuid` | NO | `gen_random_uuid()` | **Primary Key** |
| `title` | `text` | NO | — | Judul artikel |
| `slug` | `text` | NO | — | Slug URL (`UNIQUE`) |
| `content` | `text` | NO | — | Konten HTML dari editor TipTap |
| `excerpt` | `text` | YES | — | Ringkasan singkat artikel |
| `featured_image` | `text` | YES | — | URL gambar utama artikel |
| `kategori` | `text` | YES | `'Umum'` | Kategori tunggal artikel (untuk grouping & filter) |
| `tags` | `text[]` | YES | `'{}'::text[]` | Array tag / keyword SEO |
| `status` | `text` | YES | `'draft'` | `CHECK (status IN ('draft', 'published', 'archived'))` |
| `view_count` | `integer` | YES | `0` | Jumlah pembaca |
| `published_at` | `timestamptz` | YES | — | Waktu publikasi |
| `created_at` | `timestamptz` | YES | `now()` | Waktu dibuat |
| `updated_at` | `timestamptz` | YES | `now()` | Waktu diperbarui |

---

### 5. Supabase Storage

- **Bucket**: `aki-mobil-jogja` (Public)
- **Kegunaan**: Menyimpan aset gambar produk katalog, gambar hero (`/hero/*`), serta featured image dan gambar inline artikel TipTap (dikelola melalui `lib/supabase/storage.ts`).

---

## Referensi DDL SQL (Urutan Dependensi Valid)

```sql
-- Sequences
CREATE SEQUENCE IF NOT EXISTS public.products_seq;
CREATE SEQUENCE IF NOT EXISTS public.transactions_seq;
CREATE SEQUENCE IF NOT EXISTS public.specifications_id_seq;
CREATE SEQUENCE IF NOT EXISTS public.applications_id_seq;
CREATE SEQUENCE IF NOT EXISTS public.transaction_items_id_seq;

-- 1. Products & Specs
CREATE TABLE public.products (
  id text NOT NULL DEFAULT ('BAT'::text || lpad((nextval('products_seq'::regclass))::text, 3, '0'::text)),
  nama text NOT NULL,
  kategori text NOT NULL,
  merek text NOT NULL,
  tipe text NOT NULL,
  harga_modal bigint NOT NULL,
  harga_tukar bigint,
  harga_jual bigint NOT NULL,
  stok integer NOT NULL DEFAULT 10,
  garansi text,
  gambar text,
  kondisi text DEFAULT 'baru'::text,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT products_pkey PRIMARY KEY (id)
);

CREATE TABLE public.specifications (
  id bigint NOT NULL DEFAULT nextval('specifications_id_seq'::regclass),
  product_id text NOT NULL UNIQUE,
  kapasitas text NOT NULL,
  voltase text NOT NULL,
  panjang integer,
  lebar integer,
  tinggi integer,
  satuan_ukuran text DEFAULT 'mm'::text,
  berat numeric,
  polaritas text,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT specifications_pkey PRIMARY KEY (id),
  CONSTRAINT specifications_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);

CREATE TABLE public.applications (
  id bigint NOT NULL DEFAULT nextval('applications_id_seq'::regclass),
  product_id text NOT NULL,
  nama_mobil text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT applications_pkey PRIMARY KEY (id),
  CONSTRAINT applications_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);

-- 2. Customers, Transactions & Trade-in
CREATE TABLE public.customers (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  nama text NOT NULL,
  no_hp text,
  alamat text,
  kota text,
  total_pembelian integer NOT NULL DEFAULT 0,
  total_nilai_pembelian bigint NOT NULL DEFAULT 0,
  pertama_beli timestamp with time zone,
  terakhir_beli timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT customers_pkey PRIMARY KEY (id)
);

CREATE TABLE public.transactions (
  id text NOT NULL DEFAULT ((('INV-'::text || to_char(now(), 'YYYY'::text)) || '-'::text) || lpad((nextval('transactions_seq'::regclass))::text, 4, '0'::text)),
  customer_id uuid,
  customer_nama text NOT NULL,
  customer_no_hp text,
  customer_alamat text,
  tipe text NOT NULL DEFAULT 'jual'::text CHECK (tipe = ANY (ARRAY['jual'::text, 'beli'::text, 'tukar_tambah'::text])),
  status text NOT NULL DEFAULT 'draft'::text CHECK (status = ANY (ARRAY['draft'::text, 'paid'::text, 'cancelled'::text])),
  subtotal bigint NOT NULL DEFAULT 0,
  diskon bigint NOT NULL DEFAULT 0,
  total bigint NOT NULL DEFAULT 0,
  catatan text,
  dibuat_oleh text,
  paid_at timestamp with time zone,
  crm_follow_up_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT transactions_pkey PRIMARY KEY (id),
  CONSTRAINT transactions_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES public.customers(id)
);

CREATE TABLE public.transaction_items (
  id bigint NOT NULL DEFAULT nextval('transaction_items_id_seq'::regclass),
  transaction_id text NOT NULL,
  product_id text NOT NULL,
  nama_produk text NOT NULL,
  merek text NOT NULL,
  tipe_produk text NOT NULL,
  qty integer NOT NULL DEFAULT 1,
  harga_modal bigint NOT NULL,
  harga_jual bigint NOT NULL,
  harga_tukar bigint,
  subtotal bigint NOT NULL,
  garansi text,
  kondisi text DEFAULT 'baru'::text,
  nilai_aki_lama numeric DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT transaction_items_pkey PRIMARY KEY (id),
  CONSTRAINT transaction_items_transaction_id_fkey FOREIGN KEY (transaction_id) REFERENCES public.transactions(id),
  CONSTRAINT transaction_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);

CREATE TABLE public.aki_lama (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  transaction_id text,
  keterangan text NOT NULL,
  nilai bigint NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'belum_dijual'::text CHECK (status = ANY (ARRAY['belum_dijual'::text, 'terjual'::text])),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT aki_lama_pkey PRIMARY KEY (id),
  CONSTRAINT aki_lama_transaction_id_fkey FOREIGN KEY (transaction_id) REFERENCES public.transactions(id)
);

-- 3. Vehicle Battery Recommendations
CREATE TABLE public.brands (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  name text NOT NULL UNIQUE,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT brands_pkey PRIMARY KEY (id)
);

CREATE TABLE public.vehicles (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  brand_id uuid NOT NULL,
  model text NOT NULL,
  year_start integer,
  year_end integer,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT vehicles_pkey PRIMARY KEY (id),
  CONSTRAINT vehicles_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);

CREATE TABLE public.battery_types (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  code text NOT NULL UNIQUE,
  category text,
  capacity_20hr integer,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT battery_types_pkey PRIMARY KEY (id)
);

CREATE TABLE public.vehicle_battery_applications (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  vehicle_id uuid NOT NULL,
  application_type text NOT NULL CHECK (application_type = ANY (ARRAY['STANDARD'::text, 'UPGRADE'::text, 'CALCIUM_UPGRADE'::text])),
  battery_type_id uuid,
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT vehicle_battery_applications_pkey PRIMARY KEY (id),
  CONSTRAINT vehicle_battery_applications_vehicle_id_fkey FOREIGN KEY (vehicle_id) REFERENCES public.vehicles(id),
  CONSTRAINT vehicle_battery_applications_battery_type_id_fkey FOREIGN KEY (battery_type_id) REFERENCES public.battery_types(id)
);

-- 4. Blog / Articles
CREATE TABLE public.artikel (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  excerpt text,
  featured_image text,
  tags text[] DEFAULT '{}'::text[],
  status text DEFAULT 'draft'::text CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text])),
  view_count integer DEFAULT 0,
  published_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT artikel_pkey PRIMARY KEY (id)
);
```
