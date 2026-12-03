'use client';

import { useEffect, useMemo, useState } from 'react';
import { fetchArticles, type ArticleData } from '@/lib/supabase/queries';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ChevronLeft, ChevronRight, Clock, Search, Tag, X } from 'lucide-react';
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
        month: 'short',
        day: 'numeric',
    });
};

const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = (content || '').split(/\s+/).length;
    return `${Math.max(1, Math.ceil(wordCount / wordsPerMinute))} mnt baca`;
};

export default function ArticleList({ initialArticles = [] }: ArticleListProps) {
    const [allArticles, setAllArticles] = useState<ArticleData[]>(initialArticles);
    const [isLoading, setIsLoading] = useState(initialArticles.length === 0);
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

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

    // Group articles by category/tag for the collapsible right sidebar
    const categoryGroups = useMemo(() => {
        const map = new Map<string, ArticleData[]>();
        allArticles.forEach((article) => {
            const tags = article.tags && article.tags.length > 0 ? article.tags : ['Umum'];
            tags.forEach((tag) => {
                const existing = map.get(tag) || [];
                existing.push(article);
                map.set(tag, existing);
            });
        });
        return Array.from(map.entries())
            .map(([name, items]) => ({ name, items }))
            .sort((a, b) => b.items.length - a.items.length);
    }, [allArticles]);

    // Filter articles for the left grid
    const filteredArticles = useMemo(() => {
        return allArticles.filter((article) => {
            if (selectedTag) {
                const tags = article.tags && article.tags.length > 0 ? article.tags : ['Umum'];
                if (!tags.includes(selectedTag)) return false;
            }
            if (searchQuery.trim() !== '') {
                const q = searchQuery.toLowerCase();
                const matchTitle = article.title.toLowerCase().includes(q);
                const matchExcerpt = (article.excerpt || '').toLowerCase().includes(q);
                const matchTag = (article.tags || []).some((t) => t.toLowerCase().includes(q));
                if (!matchTitle && !matchExcerpt && !matchTag) return false;
            }
            return true;
        });
    }, [allArticles, selectedTag, searchQuery]);

    // Reset page when filter or search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedTag, searchQuery]);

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
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="animate-pulse space-y-3 rounded-2xl border border-border/60 p-4">
                                <div className="bg-muted rounded-xl aspect-[16/10]" />
                                <div className="h-4 bg-muted rounded w-3/4" />
                                <div className="h-3 bg-muted rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                    <div className="lg:col-span-4 animate-pulse rounded-2xl border border-border/60 p-5 space-y-4">
                        <div className="h-4 bg-muted rounded w-1/2" />
                        <div className="h-12 bg-muted rounded-lg" />
                        <div className="h-12 bg-muted rounded-lg" />
                        <div className="h-12 bg-muted rounded-lg" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* LEFT GRID — Article Cards + Pagination */}
                <div className="lg:col-span-8 min-w-0">
                    {/* Search + Active Category Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                        <div className="relative flex-1 sm:max-w-md">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari artikel atau topik..."
                                className="pl-10 h-10 rounded-lg border-border/80 bg-background shadow-none focus:border-foreground focus:ring-0 text-sm"
                            />
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {selectedTag && (
                                <button
                                    type="button"
                                    onClick={() => setSelectedTag(null)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-foreground text-background font-medium text-xs hover:bg-foreground/90 transition-colors"
                                >
                                    {selectedTag}
                                    <X className="size-3" />
                                </button>
                            )}
                            <span className="tabular-nums">
                                {filteredArticles.length} artikel
                            </span>
                        </div>
                    </div>

                    {/* 2-Column Article Grid */}
                    {paginatedArticles.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {paginatedArticles.map((article) => (
                                    <Link
                                        key={article.id}
                                        href={`/artikel/${article.slug}`}
                                        className="group bg-background rounded-2xl border border-border/80 hover:border-foreground/30 transition-colors duration-200 overflow-hidden flex flex-col h-full"
                                    >
                                        <div className="relative aspect-[16/10] bg-muted overflow-hidden">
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
                                            <span className="absolute top-3 right-3 rounded-full bg-background/90 backdrop-blur-sm border border-border/60 px-2.5 py-0.5 text-[10px] font-medium text-foreground">
                                                {article.tags?.[0] || 'Artikel'}
                                            </span>
                                        </div>

                                        <div className="p-4 lg:p-5 flex flex-col flex-1">
                                            <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-2">
                                                <span className="inline-flex items-center gap-1">
                                                    <Calendar className="size-3 shrink-0" />
                                                    {formatDate(article.published_at || article.created_at)}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock className="size-3 shrink-0" />
                                                    {getReadingTime(article.content)}
                                                </span>
                                            </div>

                                            <h2 className="text-base font-bold text-foreground leading-snug line-clamp-2 group-hover:text-foreground/75 transition-colors">
                                                {article.title}
                                            </h2>

                                            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mt-2">
                                                {article.excerpt || 'Baca selengkapnya untuk panduan dan tips perawatan aki kendaraan Anda.'}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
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
                    ) : (
                        <div className="rounded-2xl border border-border/70 bg-background py-16 px-6 text-center">
                            <p className="text-sm text-muted-foreground">
                                Belum ada artikel yang cocok dengan pencarian atau kategori ini.
                            </p>
                            {(selectedTag || searchQuery) && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedTag(null);
                                        setSearchQuery('');
                                    }}
                                    className="mt-4 h-9 px-4 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                                >
                                    Reset Filter
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* RIGHT GRID — Collapsible Category Dropdowns with Article Thumbnails */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24">
                    <div className="rounded-2xl border border-border/80 bg-background p-5">
                        <div className="flex items-center justify-between pb-3.5 border-b border-border/60">
                            <h2 className="text-sm font-semibold text-foreground">
                                Kategori Artikel
                            </h2>
                            {selectedTag && (
                                <button
                                    type="button"
                                    onClick={() => setSelectedTag(null)}
                                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    Semua
                                </button>
                            )}
                        </div>

                        {categoryGroups.length > 0 ? (
                            <Accordion
                                type="multiple"
                                defaultValue={categoryGroups.slice(0, 2).map((c) => c.name)}
                                className="divide-y divide-border/60"
                            >
                                {categoryGroups.map((group) => {
                                    const isSelected = selectedTag === group.name;
                                    return (
                                        <AccordionItem
                                            key={group.name}
                                            value={group.name}
                                            className="border-b-0"
                                        >
                                            <AccordionTrigger className="py-3.5 hover:no-underline text-xs font-semibold text-foreground">
                                                <span className="flex items-center gap-2 min-w-0">
                                                    <span className="truncate">{group.name}</span>
                                                    <span className="text-[11px] font-normal text-muted-foreground tabular-nums">
                                                        ({group.items.length})
                                                    </span>
                                                </span>
                                            </AccordionTrigger>

                                            <AccordionContent className="pb-4 pt-0">
                                                <div className="divide-y divide-border/50">
                                                    {group.items.slice(0, 5).map((item) => (
                                                        <Link
                                                            key={item.id}
                                                            href={`/artikel/${item.slug}`}
                                                            className="group/item flex items-center gap-3 py-2.5 first:pt-1 last:pb-1"
                                                        >
                                                            <div className="relative w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-muted border border-border/60">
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
                                                                <span className="text-[10px] text-muted-foreground mt-0.5 block">
                                                                    {formatDate(item.published_at || item.created_at)}
                                                                </span>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedTag(isSelected ? null : group.name)
                                                    }
                                                    className={`mt-2.5 w-full h-8 rounded-lg text-[11px] font-semibold transition-colors border ${isSelected
                                                        ? 'bg-foreground text-background border-foreground'
                                                        : 'border-border/80 bg-background text-foreground hover:bg-muted'
                                                        }`}
                                                >
                                                    {isSelected
                                                        ? 'Tampilkan Semua Artikel'
                                                        : `Filter "${group.name}"`}
                                                </button>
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
                    </div>
                </aside>
            </div>
        </div>
    );
}
