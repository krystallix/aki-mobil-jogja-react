"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Funnel, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import FilterSection from "./filter-section";
import ProductGrid from "./product-grid";

interface CatalogSectionProps {
    initialCategories: { id: string; name: string }[];
    initialBrands: { id: string; name: string }[];
    initialAmperes: { id: string; name: string }[];
    initialProducts: any[];
    headingAs?: "h1" | "h2";
}

export default function CatalogSection({
    initialCategories,
    initialBrands,
    initialAmperes,
    initialProducts,
    headingAs = "h2",
}: CatalogSectionProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [categories] = useState<{ id: string; name: string }[]>(initialCategories);
    const [brands] = useState<{ id: string; name: string }[]>(initialBrands);
    const [amperes] = useState<{ id: string; name: string }[]>(initialAmperes);
    const [products] = useState<any[]>(initialProducts);

    const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
        const param = searchParams.get('kategori');
        return param ? param.split(',') : [];
    });
    const [selectedMereks, setSelectedMereks] = useState<string[]>(() => {
        const param = searchParams.get('merek');
        return param ? param.split(',') : [];
    });
    const [selectedKondisis, setSelectedKondisis] = useState<string[]>(() => {
        const param = searchParams.get('kondisi');
        return param ? param.split(',') : [];
    });
    const [selectedAmperes, setSelectedAmperes] = useState<string[]>(() => {
        const param = searchParams.get('ampere');
        return param ? param.split(',') : [];
    });
    const [priceRange, setPriceRange] = useState<number[]>(() => {
        const param = searchParams.get('maxHarga');
        return param ? [Number(param)] : [5000000];
    });
    const [searchQuery, setSearchQuery] = useState<string>(() => {
        return searchParams.get('q') || "";
    });
    const [sheetOpen, setSheetOpen] = useState(false);
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const params = new URLSearchParams();
        if (searchQuery) params.set('q', searchQuery);
        if (selectedCategories.length > 0) params.set('kategori', selectedCategories.join(','));
        if (selectedMereks.length > 0) params.set('merek', selectedMereks.join(','));
        if (selectedKondisis.length > 0) params.set('kondisi', selectedKondisis.join(','));
        if (selectedAmperes.length > 0) params.set('ampere', selectedAmperes.join(','));
        if (priceRange[0] < 5000000) params.set('maxHarga', priceRange[0].toString());

        const queryString = params.toString();
        const url = queryString ? `${pathname}?${queryString}` : pathname;
        router.replace(url, { scroll: false });
    }, [searchQuery, selectedCategories, selectedMereks, selectedKondisis, selectedAmperes, priceRange, pathname, router]);

    useEffect(() => {
        if (sheetOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [sheetOpen]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            if (selectedCategories.length > 0 && !selectedCategories.includes(product.kategori)) {
                return false;
            }
            if (selectedMereks.length > 0 && !selectedMereks.includes(product.merek)) {
                return false;
            }
            if (selectedKondisis.length > 0) {
                const productKondisi = product.kondisi?.toLowerCase() || "baru";
                if (!selectedKondisis.includes(productKondisi)) {
                    return false;
                }
            }
            if (selectedAmperes.length > 0) {
                const hasMatchingAmpere = product.specifications?.some(
                    (spec: any) => selectedAmperes.includes(spec.kapasitas)
                );
                if (!hasMatchingAmpere) return false;
            }
            const price = product.harga_tukar || product.harga_jual;
            if (price > priceRange[0]) {
                return false;
            }
            if (searchQuery.trim() !== "") {
                const query = searchQuery.toLowerCase();
                const matchName = product.nama.toLowerCase().includes(query);
                const matchMerek = product.merek.toLowerCase().includes(query);
                const matchKategori = product.kategori.toLowerCase().includes(query);
                const matchTipe = product.tipe?.toLowerCase().includes(query);
                const matchAplikasi = product.applications?.some(
                    (app: any) => app.nama_mobil.toLowerCase().includes(query)
                );
                if (!matchName && !matchMerek && !matchKategori && !matchTipe && !matchAplikasi) {
                    return false;
                }
            }
            return true;
        });
    }, [products, selectedCategories, selectedMereks, selectedKondisis, selectedAmperes, priceRange, searchQuery]);

    const handleReset = () => {
        setSelectedCategories([]);
        setSelectedMereks([]);
        setSelectedKondisis([]);
        setSelectedAmperes([]);
        setPriceRange([5000000]);
        setSearchQuery("");
    };

    const activeFiltersCount =
        selectedCategories.length +
        selectedMereks.length +
        selectedKondisis.length +
        selectedAmperes.length +
        (priceRange[0] < 5000000 ? 1 : 0);

    return (
        <>
            <section className="py-8 lg:py-12 bg-neutral-50/80">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Left Sticky Filter Sidebar (Desktop) */}
                        <aside className="hidden md:block w-[260px] lg:w-[276px] shrink-0 sticky top-20 self-start">
                            <FilterSection
                                selectedCategories={selectedCategories}
                                setSelectedCategories={setSelectedCategories}
                                selectedMereks={selectedMereks}
                                setSelectedMereks={setSelectedMereks}
                                selectedKondisis={selectedKondisis}
                                setSelectedKondisis={setSelectedKondisis}
                                selectedAmperes={selectedAmperes}
                                setSelectedAmperes={setSelectedAmperes}
                                priceRange={priceRange}
                                setPriceRange={setPriceRange}
                                categories={categories}
                                brands={brands}
                                amperes={amperes}
                                products={products}
                                onReset={handleReset}
                            />
                        </aside>

                        {/* Right Product Showcase Area */}
                        <div className="flex-1 min-w-0 w-full">
                            {/* Top Row: Heading + Longer Search Input + Mobile Filter Trigger */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                                <div className="flex items-baseline gap-2 shrink-0">
                                    {headingAs === "h1" ? (
                                        <h1 className="text-xl lg:text-2xl font-bold tracking-tight text-foreground">
                                            Katalog Aki Mobil
                                        </h1>
                                    ) : (
                                        <h2 className="text-xl lg:text-2xl font-bold tracking-tight text-foreground">
                                            Katalog Produk
                                        </h2>
                                    )}
                                    <span className="text-xs text-muted-foreground tabular-nums">
                                        ({filteredProducts.length})
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 w-full sm:flex-1 sm:max-w-md lg:max-w-lg">
                                    <div className="relative flex-1">
                                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            id="search"
                                            type="text"
                                            placeholder="Cari nama, tipe baterai, atau kendaraan..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-10 h-10 rounded-lg border-border/80 bg-background shadow-none focus:border-foreground focus:ring-0 text-sm"
                                        />
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => setSheetOpen(true)}
                                        className="md:hidden relative h-10 w-10 rounded-lg border-border/80 bg-background shadow-none shrink-0"
                                        aria-label="Filter Produk"
                                    >
                                        <Funnel className="size-4" />
                                        {activeFiltersCount > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                                                {activeFiltersCount}
                                            </span>
                                        )}
                                    </Button>
                                </div>
                            </div>

                            <ProductGrid
                                products={filteredProducts}
                                onReset={handleReset}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile Filter Sheet */}
            <AnimatePresence>
                {sheetOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "100%" }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-[100] bg-background flex flex-col md:hidden"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border bg-background shrink-0">
                            <div>
                                <h3 className="font-bold text-sm text-foreground">Filter Produk</h3>
                                <p className="text-xs text-muted-foreground">Sesuaikan dengan kebutuhan Anda</p>
                            </div>
                            <button
                                className="text-foreground p-2 rounded-md hover:bg-muted transition-colors"
                                onClick={() => setSheetOpen(false)}
                                aria-label="Tutup filter"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 bg-neutral-50/70">
                            <FilterSection
                                selectedCategories={selectedCategories}
                                setSelectedCategories={setSelectedCategories}
                                selectedMereks={selectedMereks}
                                setSelectedMereks={setSelectedMereks}
                                selectedKondisis={selectedKondisis}
                                setSelectedKondisis={setSelectedKondisis}
                                selectedAmperes={selectedAmperes}
                                setSelectedAmperes={setSelectedAmperes}
                                priceRange={priceRange}
                                setPriceRange={setPriceRange}
                                categories={categories}
                                brands={brands}
                                amperes={amperes}
                                products={products}
                                onReset={handleReset}
                            />
                        </div>

                        <div className="p-4 border-t border-border bg-background shrink-0 pb-7">
                            <Button
                                className="w-full h-10 rounded-lg text-sm font-semibold shadow-none"
                                onClick={() => setSheetOpen(false)}
                            >
                                Terapkan Filter ({filteredProducts.length} Produk)
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
