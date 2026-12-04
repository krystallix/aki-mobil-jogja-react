'use client';

import { useEffect, useMemo, useState } from 'react';
import { fetchArticles, type ArticleData } from '@/lib/supabase/queries';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, Clock, Search, Tag, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

interface ArticleListProps {
    initialArticles?: ArticleData[];
}

const ARTICLES_PER_PAGE = 6;

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = (content || '').split(/\s+/).length;
    return `${Math.max(1, Math.ceil(wordCount / wordsPerMinute))} mnt baca`;
};

export default function ArticleList({ initialArticles = [] }: ArticleListProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const selectedCategory = searchParams.get('kategori');

    const [allArticles, setAllArticles] = useState<ArticleData[]>(initialArticles);
    const [isLoading, setIsLoading] = useState(initialArticles.length === 0);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const setCategoryParam = (category: string | null) => {
        const params = new URLSearchParams(searchParams.toString());
        if (category) {
            params.set('kategori', category);
        } else {
            params.delete('kategori');
        }
        const qs = params.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    };

    useEffect(() => {
        if (initialArticles.length > 0) {
            setAllArticles(initialArticles);
            setIsLoading(false);
            return;
        }

        let isMounted = true;
        async function loadArticles() {
            setIsLoading(true);
            try {
                const data = await fetchArticles({ status: 'published' });
                if (isMounted) {
                    setAllArticles(data);
                    setIsLoading(false);
                }
            } catch (error) {
                console.error('Failed to load articles:', error);
                if (isMounted) {
                    setAllArticles([]);
                    setIsLoading(false);
                }
            }
        }
        loadArticles();
        return () => {
            isMounted = false;
        };
    }, [initialArticles]);

    // Group articles by single `kategori` column for the collapsible right sidebar
    const categoryGroups = useMemo(() => {
        const map = new Map<string, ArticleData[]>();
        allArticles.forEach((article) => {
            const category = article.kategori?.trim() || 'Umum';
            const existing = map.get(category) || [];
            existing.push(article);
            map.set(category, existing);
        });
        return Array.from(map.entries())
            .map(([name, items]) => ({ name, items }))
            .sort((a, b) => b.items.length - a.items.length);
    }, [allArticles]);

    const matchedCategoryGroup = useMemo(() => {
        if (!selectedCategory) return null;
        return (
            categoryGroups.find(
                (g) => g.name.toLowerCase() === selectedCategory.toLowerCase()
            ) || null
        );
    }, [selectedCategory, categoryGroups]);

    const isInvalidCategory = Boolean(selectedCategory && !matchedCategoryGroup);
    const effectiveCategory = matchedCategoryGroup ? matchedCategoryGroup.name : null;

    // Show 1 large featured article when browsing "Semua" (or fallback from invalid category) without search on page 1
    const showFeatured = !effectiveCategory && !searchQuery.trim() && currentPage === 1 && allArticles.length > 0;
    const featuredArticle = showFeatured ? allArticles[0] : null;

    // Filter articles for the left grid
    const filteredArticles = useMemo(() => {
        const base = !effectiveCategory && !searchQuery.trim() && allArticles.length > 0
            ? allArticles.slice(1)
            : allArticles;

        return base.filter((article) => {
            const category = article.kategori?.trim() || 'Umum';
            if (effectiveCategory && category !== effectiveCategory) {
                return false;
            }
            if (searchQuery.trim() !== '') {
                const q = searchQuery.toLowerCase();
                const matchTitle = article.title.toLowerCase().includes(q);
                const matchExcerpt = (article.excerpt || '').toLowerCase().includes(q);
                const matchCategory = category.toLowerCase().includes(q);
                const matchTag = (article.tags || []).some((t) => t.toLowerCase().includes(q));
                if (!matchTitle && !matchExcerpt && !matchCategory && !matchTag) return false;
            }
            return true;
        });
    }, [allArticles, effectiveCategory, searchQuery]);

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchQuery]);

    const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE));
    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
    const paginatedArticles = filteredArticles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else if (currentPage <= 3) {
            pages.push(1, 2, 3, 4, '...', totalPages);
        } else if (currentPage >= totalPages - 2) {
            pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
        } else {
            pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
        }
        return pages;
    };

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-6">
                <div className="h-11 bg-muted rounded-xl animate-pulse" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
                    <div className="lg:col-span-8 bg-muted rounded-3xl min-h-[380px]" />
                    <div className="lg:col-span-4 bg-muted rounded-2xl min-h-[380px]" />
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-7">
            {/* Search Input — Placed Above Bento Grid */}
            <div className="relative max-w-xl">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari artikel atau topik..."
                    className="pl-10 pr-9 h-11 rounded-xl border-border/80 bg-background shadow-none focus:border-foreground focus:ring-0 text-sm"
                />
                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Hapus pencarian"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X className="size-4" />
                    </button>
                )}
            </div>

            {/* Active Category Soft Blue Banner */}
            {selectedCategory && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-blue-50 border border-blue-200/70 border-l-4 border-l-blue-600 px-4 py-3 text-xs sm:text-sm">
                    <div className="flex items-center gap-2.5 min-w-0 text-neutral-800">
                        <Tag className="size-4 text-blue-600 shrink-0" />
                        {isInvalidCategory ? (
                            <p className="truncate">
                                Kategori tidak ditemukan, menampilkan semua artikel.
                            </p>
                        ) : (
                            <p className="truncate">
                                Menampilkan seluruh artikel kategori{' '}
                                <span className="font-bold text-neutral-950">{effectiveCategory}</span>
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => setCategoryParam(null)}
                        aria-label="Reset filter kategori"
                        className="h-7 w-7 rounded-md text-blue-700 hover:bg-blue-100 flex items-center justify-center transition-colors shrink-0"
                    >
                        <X className="size-4" />
                    </button>
                </div>
            )}

            {/* Main 2-Column Layout: Left (Single Featured Bento + Article Grid + Pagination) | Right (Kategori Sidebar) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* LEFT COLUMN */}
                <div className="lg:col-span-8 min-w-0 space-y-10">
                    {/* Single Featured Bento Card */}
                    {featuredArticle && (
                        <div className="group">
                            <Link href={`/artikel/${featuredArticle.slug}`} className="block">
                                <div className="relative min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] rounded-3xl overflow-hidden bg-neutral-950">
                                    {featuredArticle.featured_image && (
                                        <Image
                                            src={featuredArticle.featured_image}
                                            alt={featuredArticle.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            priority
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-neutral-950/55 z-10" />
                                    <div className="absolute bottom-0 left-0 p-6 sm:p-8 lg:p-10 text-white w-full z-20">
                                        <div className="flex items-center gap-3 mb-3 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                                            <span className="bg-white text-neutral-950 px-2.5 py-0.5 rounded-full">
                                                {featuredArticle.kategori?.trim() || 'Umum'}
                                            </span>
                                            <span>{getReadingTime(featuredArticle.content)}</span>
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4 leading-[1.12] max-w-2xl">
                                            {featuredArticle.title}
                                        </h2>
                                        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 group-hover:text-white">
                                            <span>Baca Artikel</span>
                                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    )}

                    {/* 2-Column Article Grid */}
                    {paginatedArticles.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
                                {paginatedArticles.map((article) => (
                                    <Link
                                        key={article.id}
                                        href={`/artikel/${article.slug}`}
                                        className="group block space-y-3.5"
                                    >
                                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted">
                                            {article.featured_image ? (
                                                <Image
                                                    src={article.featured_image}
                                                    alt={article.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-muted">
                                                    <Tag className="w-8 h-8 text-muted-foreground/30" />
                                                </div>
                                            )}
                                            <span className="absolute top-3 left-3 rounded-full bg-background/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground">
                                                {article.kategori?.trim() || 'Umum'}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                                                <span className="inline-flex items-center gap-1">
                                                    <Calendar className="size-3 shrink-0" />
                                                    {formatDate(article.published_at || article.created_at)}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock className="size-3 shrink-0" />
                                                    {getReadingTime(article.content)}
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-bold tracking-tight text-foreground leading-snug line-clamp-2 group-hover:text-muted-foreground transition-colors">
                                                {article.title}
                                            </h3>

                                            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                                                {article.excerpt || 'Temukan informasi selengkapnya mengenai topik ini di artikel kami...'}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="pt-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <p className="text-xs text-muted-foreground tabular-nums">
                                        Halaman {currentPage} dari {totalPages}
                                    </p>

                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                                            disabled={currentPage === 1}
                                            aria-label="Halaman sebelumnya"
                                            className="h-8 w-8 rounded-lg border border-border bg-background hover:bg-muted disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                                        >
                                            <ChevronLeft className="size-4" />
                                        </button>

                                        {getPageNumbers().map((page, idx) =>
                                            page === '...' ? (
                                                <span
                                                    key={`ellipsis-${idx}`}
                                                    className="px-2 text-xs text-muted-foreground"
                                                >
                                                    ...
                                                </span>
                                            ) : (
                                                <button
                                                    key={page}
                                                    type="button"
                                                    onClick={() => handlePageChange(page as number)}
                                                    className={`h-8 min-w-8 px-2.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${currentPage === page
                                                        ? 'bg-foreground text-background'
                                                        : 'border border-border bg-background text-foreground hover:bg-muted'
                                                        }`}
                                                >
                                                    {page}
                                                </button>
                                            )
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                                            disabled={currentPage === totalPages}
                                            aria-label="Halaman berikutnya"
                                            className="h-8 w-8 rounded-lg border border-border bg-background hover:bg-muted disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                                        >
                                            <ChevronRight className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : !featuredArticle ? (
                        <div className="py-16 text-center">
                            <p className="text-sm text-muted-foreground">
                                Belum ada artikel yang cocok dengan pencarian atau kategori ini.
                            </p>
                            {(selectedCategory || searchQuery) && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCategoryParam(null);
                                        setSearchQuery('');
                                    }}
                                    className="mt-4 h-9 px-4 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                                >
                                    Reset Filter
                                </button>
                            )}
                        </div>
                    ) : null}
                </div>

                {/* RIGHT COLUMN — Collapsible Categories Sidebar (Aligned with Featured Bento) */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24">
                    <div className="flex items-center justify-between pb-2">
                        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                            Kategori
                        </h2>
                        {selectedCategory && (
                            <button
                                type="button"
                                onClick={() => setCategoryParam(null)}
                                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Reset
                            </button>
                        )}
                    </div>

                    {categoryGroups.length > 0 ? (
                        <Accordion
                            type="multiple"
                            defaultValue={categoryGroups.slice(0, 2).map((c) => c.name)}
                            className="space-y-1"
                        >
                            {categoryGroups.map((group) => {
                                const isSelected = effectiveCategory === group.name;
                                return (
                                    <AccordionItem
                                        key={group.name}
                                        value={group.name}
                                        className="border-b-0 not-last:border-b-0"
                                    >
                                        <div className="flex items-center justify-between gap-2 w-full">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setCategoryParam(isSelected ? null : group.name)
                                                }
                                                className={`flex-1 min-w-0 py-2.5 text-left text-xs font-semibold uppercase tracking-wider transition-colors truncate ${isSelected
                                                    ? 'text-blue-600'
                                                    : 'text-foreground hover:text-muted-foreground'
                                                    }`}
                                            >
                                                {group.name}
                                                <span className="ml-1.5 text-[11px] font-normal text-muted-foreground tabular-nums">
                                                    ({group.items.length})
                                                </span>
                                            </button>
                                            <AccordionTrigger className="py-2.5 pl-2 pr-0 items-center hover:no-underline text-muted-foreground shrink-0" />
                                        </div>

                                        <AccordionContent className="pb-4 pt-1 [&_a]:no-underline">
                                            <div className="space-y-3">
                                                {group.items.slice(0, 5).map((item) => (
                                                    <Link
                                                        key={item.id}
                                                        href={`/artikel/${item.slug}`}
                                                        className="group/item flex items-center gap-3"
                                                    >
                                                        <div className="relative w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-muted">
                                                            {item.featured_image ? (
                                                                <Image
                                                                    src={item.featured_image}
                                                                    alt={item.title}
                                                                    fill
                                                                    className="object-cover group-hover/item:scale-105 transition-transform duration-300"
                                                                    sizes="48px"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center bg-muted">
                                                                    <Tag className="size-4 text-muted-foreground/40" />
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="text-xs font-medium text-foreground group-hover/item:text-muted-foreground line-clamp-2 leading-snug transition-colors">
                                                                {item.title}
                                                            </p>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                );
                            })}
                        </Accordion>
                    ) : (
                        <p className="text-xs text-muted-foreground py-4">
                            Belum ada kategori tersedia.
                        </p>
                    )}
                </aside>
            </div>
        </div>
    );
}
