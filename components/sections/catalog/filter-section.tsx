"use client"
import { X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface FilterSectionProps {
    selectedCategories: string[];
    setSelectedCategories: (value: string[]) => void;
    selectedMereks: string[];
    setSelectedMereks: (value: string[]) => void;
    selectedKondisis: string[];
    setSelectedKondisis: (value: string[]) => void;
    selectedAmperes: string[];
    setSelectedAmperes: (value: string[]) => void;
    priceRange: number[];
    setPriceRange: (value: number[]) => void;
    categories: { id: string; name: string }[];
    brands: { id: string; name: string }[];
    amperes: { id: string; name: string }[];
    products?: any[];
    onReset: () => void;
}

export default function FilterSection({
    selectedCategories,
    setSelectedCategories,
    selectedMereks,
    setSelectedMereks,
    selectedKondisis,
    setSelectedKondisis,
    selectedAmperes,
    setSelectedAmperes,
    categories,
    brands,
    amperes,
    onReset,
}: FilterSectionProps) {
    const handleCategoryChange = (categoryName: string, checked: boolean) => {
        if (checked) {
            setSelectedCategories([...selectedCategories, categoryName]);
        } else {
            setSelectedCategories(selectedCategories.filter((c) => c !== categoryName));
        }
    };

    const handleMerekChange = (merekName: string, checked: boolean) => {
        if (checked) {
            setSelectedMereks([...selectedMereks, merekName]);
        } else {
            setSelectedMereks(selectedMereks.filter((m) => m !== merekName));
        }
    };

    const handleAmpereChange = (ampereName: string, checked: boolean) => {
        if (checked) {
            setSelectedAmperes([...selectedAmperes, ampereName]);
        } else {
            setSelectedAmperes(selectedAmperes.filter((a) => a !== ampereName));
        }
    };

    const hasActiveFilters =
        selectedCategories.length > 0 ||
        selectedMereks.length > 0 ||
        selectedKondisis.length > 0 ||
        selectedAmperes.length > 0;

    const currentKondisi =
        selectedKondisis.length === 0
            ? "all"
            : selectedKondisis.length === 1
                ? selectedKondisis[0]
                : "all";

    return (
        <div className="bg-background rounded-2xl border border-border/60 p-5">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <h3 className="text-sm font-semibold text-foreground">Filter Produk</h3>
                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Hapus
                        <X className="size-3" />
                    </button>
                )}
            </div>

            {/* Kondisi — Segmented Buttons */}
            <div className="py-4 border-b border-border/60">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                    Kondisi
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                    {[
                        { id: "all", label: "Semua" },
                        { id: "baru", label: "Baru" },
                        { id: "bekas", label: "Bekas" },
                    ].map((opt) => {
                        const isActive = currentKondisi === opt.id;
                        return (
                            <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                    setSelectedKondisis(opt.id === "all" ? [] : [opt.id])
                                }
                                className={`h-8 rounded-md text-xs transition-colors border ${isActive
                                    ? "border-foreground text-foreground font-semibold bg-background"
                                    : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                                    }`}
                            >
                                {opt.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Accordion Groups */}
            <Accordion
                type="multiple"
                defaultValue={["merek", "kategori", "ampere"]}
                className="divide-y divide-border/60"
            >
                {/* Merek — 2-column checkbox grid */}
                <AccordionItem value="merek" className="border-b-0 py-1">
                    <AccordionTrigger className="py-3 hover:no-underline text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground">
                        Merek {selectedMereks.length > 0 && `(${selectedMereks.length})`}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-1">
                        <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 max-h-52 overflow-y-auto pr-1">
                            {brands.map((brand) => (
                                <div key={brand.id} className="flex items-center space-x-2 min-w-0">
                                    <Checkbox
                                        id={`brand-${brand.id}`}
                                        checked={selectedMereks.includes(brand.name)}
                                        onCheckedChange={(checked) =>
                                            handleMerekChange(brand.name, checked as boolean)
                                        }
                                        className="data-[state=checked]:bg-neutral-950 data-[state=checked]:border-neutral-950"
                                    />
                                    <Label
                                        htmlFor={`brand-${brand.id}`}
                                        className="text-xs font-normal text-foreground cursor-pointer truncate"
                                    >
                                        {brand.name}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Kategori — 2-column checkbox grid */}
                <AccordionItem value="kategori" className="border-b-0 py-1">
                    <AccordionTrigger className="py-3 hover:no-underline text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground">
                        Kategori {selectedCategories.length > 0 && `(${selectedCategories.length})`}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-1">
                        <div className="grid grid-cols-2 gap-x-2 gap-y-2.5">
                            {categories.map((cat) => (
                                <div key={cat.id} className="flex items-center space-x-2 min-w-0">
                                    <Checkbox
                                        id={`cat-${cat.id}`}
                                        checked={selectedCategories.includes(cat.name)}
                                        onCheckedChange={(checked) =>
                                            handleCategoryChange(cat.name, checked as boolean)
                                        }
                                        className="data-[state=checked]:bg-neutral-950 data-[state=checked]:border-neutral-950"
                                    />
                                    <Label
                                        htmlFor={`cat-${cat.id}`}
                                        className="text-xs font-normal text-foreground cursor-pointer truncate"
                                    >
                                        {cat.name}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Kapasitas — 2-column checkbox grid */}
                <AccordionItem value="ampere" className="border-b-0 py-1">
                    <AccordionTrigger className="py-3 hover:no-underline text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground">
                        Kapasitas {selectedAmperes.length > 0 && `(${selectedAmperes.length})`}
                    </AccordionTrigger>
                    <AccordionContent className="pb-3 pt-1">
                        <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 max-h-48 overflow-y-auto pr-1">
                            {amperes.map((amp) => (
                                <div key={amp.id} className="flex items-center space-x-2 min-w-0">
                                    <Checkbox
                                        id={`amp-${amp.id}`}
                                        checked={selectedAmperes.includes(amp.name)}
                                        onCheckedChange={(checked) =>
                                            handleAmpereChange(amp.name, checked as boolean)
                                        }
                                        className="data-[state=checked]:bg-neutral-950 data-[state=checked]:border-neutral-950"
                                    />
                                    <Label
                                        htmlFor={`amp-${amp.id}`}
                                        className="text-xs font-normal text-foreground cursor-pointer truncate"
                                    >
                                        {amp.name}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
