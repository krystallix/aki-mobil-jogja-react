# Skema Fix — Security, RLS, RPC & Indexes (`Siswanto Aki`)

Script SQL berikut bersifat **idempotent** (aman dijalankan ulang di **Supabase SQL Editor**).  
Mencakup:
1. Penambahan kolom yang dipakai aplikasi (`artikel.kategori`, `transactions.crm_follow_up_at`).
2. Aktivasi **Row Level Security (RLS)** di seluruh tabel + kebijakan akses ketat (`anon` vs `authenticated`).
3. Proteksi kolom sensitif `products.harga_modal` agar tidak bisa dibaca oleh `anon` lewat REST API.
4. Fungsi RPC **`public.get_public_invoice`** (`SECURITY DEFINER`) untuk halaman `/invoice/[id]` tanpa membuka tabel `transactions` dan tanpa mengekspos `harga_modal`.
5. Index performa pada kolom foreign key dan filter utama.

> **Penting:** Pastikan opsi **Allow new users to sign up** dimatikan di *Supabase Dashboard → Authentication → Providers → Email* agar hanya akun admin resmi yang bisa login sebagai `authenticated`.

---

```sql
-- ============================================================================
-- 1. KOLOM TAMBAHAN YANG DIPAKAI APLIKASI
-- ============================================================================

ALTER TABLE public.artikel
  ADD COLUMN IF NOT EXISTS kategori text DEFAULT 'Umum';

ALTER TABLE public.transactions
  ADD COLUMN IF NOT EXISTS crm_follow_up_at timestamp with time zone;


-- ============================================================================
-- 2. AKTIVASI ROW LEVEL SECURITY (RLS) DI SEMUA TABEL
-- ============================================================================

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transaction_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aki_lama ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artikel ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battery_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicle_battery_applications ENABLE ROW LEVEL SECURITY;


-- ============================================================================
-- 2B. BERSIHKAN SEMUA POLICY LAMA DI 12 TABEL (MENCEGAH POLICY PERMISSIVE BOCOR)
-- ============================================================================
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN (
        'transactions', 'transaction_items', 'customers', 'aki_lama',
        'artikel', 'products', 'specifications', 'applications',
        'brands', 'vehicles', 'battery_types', 'vehicle_battery_applications'
      )
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I;', r.policyname, r.schemaname, r.tablename);
  END LOOP;
END $$;


-- ============================================================================
-- 3. POLICIES: TABEL INTERNAL (100% TERTUTUP UNTUK ANON, KHUSUS ADMIN)
-- ============================================================================

-- Defense-in-depth: cabut semua privilege tabel internal dari anon
-- (RPC get_public_invoice tetap jalan karena SECURITY DEFINER)
REVOKE ALL ON public.transactions, public.transaction_items, public.customers, public.aki_lama FROM anon;

-- transactions
DROP POLICY IF EXISTS "admin_all_transactions" ON public.transactions;
CREATE POLICY "admin_all_transactions"
  ON public.transactions
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- transaction_items
DROP POLICY IF EXISTS "admin_all_transaction_items" ON public.transaction_items;
CREATE POLICY "admin_all_transaction_items"
  ON public.transaction_items
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- customers
DROP POLICY IF EXISTS "admin_all_customers" ON public.customers;
CREATE POLICY "admin_all_customers"
  ON public.customers
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- aki_lama
DROP POLICY IF EXISTS "admin_all_aki_lama" ON public.aki_lama;
CREATE POLICY "admin_all_aki_lama"
  ON public.aki_lama
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================================
-- 4. POLICIES: ARTIKEL (ANON HANYA BACA PUBLISHED, ADMIN FULL ACCESS)
-- ============================================================================

DROP POLICY IF EXISTS "public_read_published_artikel" ON public.artikel;
CREATE POLICY "public_read_published_artikel"
  ON public.artikel
  FOR SELECT
  TO anon
  USING (status = 'published');

DROP POLICY IF EXISTS "admin_all_artikel" ON public.artikel;
CREATE POLICY "admin_all_artikel"
  ON public.artikel
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ============================================================================
-- 5. POLICIES: KATALOG & REKOMENDASI (ANON READ-ONLY, ADMIN FULL ACCESS)
-- ============================================================================

-- products
DROP POLICY IF EXISTS "public_read_products" ON public.products;
CREATE POLICY "public_read_products"
  ON public.products
  FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "admin_all_products" ON public.products;
CREATE POLICY "admin_all_products"
  ON public.products
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Proteksi kolom harga_modal agar tidak bisa dibaca anon via REST API
REVOKE SELECT ON public.products FROM anon;
GRANT SELECT (
  id, slug, nama, kategori, merek, tipe,
  harga_tukar, harga_jual, stok, garansi,
  gambar, kondisi, created_at, updated_at
) ON public.products TO anon;

-- specifications
DROP POLICY IF EXISTS "public_read_specifications" ON public.specifications;
CREATE POLICY "public_read_specifications"
  ON public.specifications
  FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "admin_all_specifications" ON public.specifications;
CREATE POLICY "admin_all_specifications"
  ON public.specifications
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- applications
DROP POLICY IF EXISTS "public_read_applications" ON public.applications;
CREATE POLICY "public_read_applications"
  ON public.applications
  FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "admin_all_applications" ON public.applications;
CREATE POLICY "admin_all_applications"
  ON public.applications
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- brands, vehicles, battery_types, vehicle_battery_applications
DROP POLICY IF EXISTS "public_read_brands" ON public.brands;
CREATE POLICY "public_read_brands" ON public.brands FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "admin_all_brands" ON public.brands;
CREATE POLICY "admin_all_brands" ON public.brands FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_vehicles" ON public.vehicles;
CREATE POLICY "public_read_vehicles" ON public.vehicles FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "admin_all_vehicles" ON public.vehicles;
CREATE POLICY "admin_all_vehicles" ON public.vehicles FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_battery_types" ON public.battery_types;
CREATE POLICY "public_read_battery_types" ON public.battery_types FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "admin_all_battery_types" ON public.battery_types;
CREATE POLICY "admin_all_battery_types" ON public.battery_types FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_vehicle_battery_applications" ON public.vehicle_battery_applications;
CREATE POLICY "public_read_vehicle_battery_applications" ON public.vehicle_battery_applications FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "admin_all_vehicle_battery_applications" ON public.vehicle_battery_applications;
CREATE POLICY "admin_all_vehicle_battery_applications" ON public.vehicle_battery_applications FOR ALL TO authenticated USING (true) WITH CHECK (true);


-- ============================================================================
-- 6. RPC AMAN UNTUK HALAMAN PUBLIK /invoice/[id]
-- ============================================================================
-- Mengembalikan 1 invoice yang cocok dengan suffix ID + prefix customer_id
-- tanpa mengekspos tabel transactions/transaction_items dan tanpa harga_modal.

CREATE OR REPLACE FUNCTION public.get_public_invoice(
  p_invoice_suffix text,
  p_uuid_prefix text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_suffix text := trim(coalesce(p_invoice_suffix, ''));
  v_prefix text := trim(coalesce(p_uuid_prefix, ''));
  v_result jsonb;
BEGIN
  -- Validasi panjang minimal untuk mencegah brute-force
  IF length(v_suffix) < 3 OR length(v_prefix) < 6 THEN
    RETURN NULL;
  END IF;

  SELECT jsonb_build_object(
    'id', t.id,
    'customer_nama', t.customer_nama,
    'customer_no_hp', t.customer_no_hp,
    'customer_alamat', t.customer_alamat,
    'tipe', t.tipe,
    'status', t.status,
    'subtotal', t.subtotal,
    'diskon', t.diskon,
    'total', t.total,
    'catatan', t.catatan,
    'created_at', t.created_at,
    'paid_at', t.paid_at,
    'transaction_items', coalesce((
      SELECT jsonb_agg(
        jsonb_build_object(
          'id', ti.id,
          'nama_produk', ti.nama_produk,
          'merek', ti.merek,
          'tipe_produk', ti.tipe_produk,
          'qty', ti.qty,
          'harga_jual', ti.harga_jual,
          'harga_tukar', ti.harga_tukar,
          'subtotal', ti.subtotal,
          'garansi', ti.garansi,
          'kondisi', ti.kondisi
        )
        ORDER BY ti.id ASC
      )
      FROM public.transaction_items ti
      WHERE ti.transaction_id = t.id
    ), '[]'::jsonb)
  )
  INTO v_result
  FROM public.transactions t
  WHERE t.id ILIKE '%-' || v_suffix
    AND t.customer_id IS NOT NULL
    AND t.customer_id::text LIKE v_prefix || '%'
  ORDER BY t.created_at DESC
  LIMIT 1;

  RETURN v_result;
END;
$$;

REVOKE ALL ON FUNCTION public.get_public_invoice(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_invoice(text, text) TO anon, authenticated;


-- ============================================================================
-- 7. INDEX PERFORMA
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_transactions_customer_id ON public.transactions (customer_id);
CREATE INDEX IF NOT EXISTS idx_transactions_status_created ON public.transactions (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_paid_at ON public.transactions (paid_at);
CREATE INDEX IF NOT EXISTS idx_transaction_items_tx_id ON public.transaction_items (transaction_id);
CREATE INDEX IF NOT EXISTS idx_transaction_items_product_id ON public.transaction_items (product_id);
CREATE INDEX IF NOT EXISTS idx_applications_product_id ON public.applications (product_id);
CREATE INDEX IF NOT EXISTS idx_aki_lama_tx_id ON public.aki_lama (transaction_id);
CREATE INDEX IF NOT EXISTS idx_aki_lama_status ON public.aki_lama (status);
CREATE INDEX IF NOT EXISTS idx_artikel_status_created ON public.artikel (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_artikel_kategori ON public.artikel (kategori);
CREATE INDEX IF NOT EXISTS idx_products_kategori ON public.products (kategori);
CREATE INDEX IF NOT EXISTS idx_products_merek ON public.products (merek);
```

---

## Verifikasi Setelah Menjalankan SQL

1. Cek status RLS semua tabel:
```sql
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;
```
Pastikan seluruh tabel bernilai `rowsecurity = true`.

2. Uji RPC invoice:
```sql
SELECT public.get_public_invoice('0001', '<6+ karakter awal customer_id>');
```
Pastikan mengembalikan JSON invoice tanpa field `harga_modal`.
