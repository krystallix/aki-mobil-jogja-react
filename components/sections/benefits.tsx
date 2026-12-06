'use client'

import { useState, useEffect, useCallback, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { GoogleReview, GoogleReviewsData } from "@/lib/gmaps-reviews";

const DEFAULT_GMAPS_URL = "https://maps.app.goo.gl/5HMELaoS5FQHydRcA";

interface BenefitsSectionProps {
    initialData?: GoogleReviewsData;
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function AuthorAvatar({
    name,
    avatarUrl,
    sizeClass = "w-10 h-10",
}: {
    name: string;
    avatarUrl: string | null;
    sizeClass?: string;
}) {
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setImgError(false);
    }, [avatarUrl]);

    if (avatarUrl && !imgError) {
        return (
            <img
                src={avatarUrl}
                alt={name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className={`${sizeClass} rounded-full object-cover border border-border/80 bg-muted shrink-0`}
            />
        );
    }

    return (
        <div
            className={`${sizeClass} rounded-full border border-border/80 bg-muted text-foreground/80 text-xs font-semibold flex items-center justify-center shrink-0`}
            aria-hidden="true"
        >
            {getInitials(name)}
        </div>
    );
}

function AuthorProfileHover({
    review,
    onOpenChange,
}: {
    review: GoogleReview;
    onOpenChange?: (open: boolean) => void;
}) {
    const [open, setOpen] = useState(false);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const setHoverOpen = useCallback(
        (next: boolean) => {
            setOpen(next);
            onOpenChange?.(next);
        },
        [onOpenChange]
    );

    const handleEnter = useCallback(() => {
        if (closeTimer.current) {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
        setHoverOpen(true);
    }, [setHoverOpen]);

    const handleLeave = useCallback(() => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => {
            setHoverOpen(false);
        }, 120);
    }, [setHoverOpen]);

    useEffect(() => {
        return () => {
            if (closeTimer.current) clearTimeout(closeTimer.current);
        };
    }, []);

    return (
        <Popover
            open={open}
            onOpenChange={(next) => {
                if (closeTimer.current) clearTimeout(closeTimer.current);
                setHoverOpen(next);
            }}
        >
            <PopoverTrigger asChild>
                <div
                    role="button"
                    tabIndex={0}
                    onMouseEnter={handleEnter}
                    onMouseLeave={handleLeave}
                    className="inline-flex items-center gap-3 mb-4 group cursor-pointer focus:outline-none"
                >
                    <div className="relative">
                        <AuthorAvatar
                            name={review.name}
                            avatarUrl={review.avatarUrl}
                            sizeClass="w-10 h-10"
                        />
                        {review.isLocalGuide && (
                            <span
                                title="Local Guide"
                                className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center ring-2 ring-background"
                            >
                                <Award className="size-2.5" />
                            </span>
                        )}
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-semibold text-foreground group-hover:underline underline-offset-4 leading-tight">
                            {review.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            Ulasan Google Maps
                        </p>
                    </div>
                </div>
            </PopoverTrigger>

            <PopoverContent
                align="start"
                side="bottom"
                sideOffset={8}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
                onOpenAutoFocus={(e) => e.preventDefault()}
                className="w-64 p-3.5 rounded-xl border border-border bg-popover text-popover-foreground shadow-lg"
            >
                <div className="flex items-center gap-3">
                    <AuthorAvatar
                        name={review.name}
                        avatarUrl={review.avatarUrl}
                        sizeClass="w-10 h-10"
                    />
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground truncate leading-tight">
                            {review.name}
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                            {review.isLocalGuide ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
                                    <Award className="size-3" />
                                    Local Guide
                                </span>
                            ) : (
                                <span className="text-[11px] text-muted-foreground">
                                    Kontributor Google Maps
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <p className="mt-3 pt-2.5 border-t border-border/60 text-xs text-muted-foreground tabular-nums">
                    <span className="font-medium text-foreground">{review.reviewsCount ?? 0}</span> ulasan
                    <span className="mx-1.5">·</span>
                    <span className="font-medium text-foreground">{review.photosCount ?? 0}</span> foto
                </p>

                {review.authorUrl && (
                    <a
                        href={review.authorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 pt-2.5 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <span>Lihat profil di Google Maps</span>
                        <ArrowUpRight className="size-3.5" />
                    </a>
                )}
            </PopoverContent>
        </Popover>
    );
}

export default function BenefitsSection({ initialData }: BenefitsSectionProps) {
    const [data, setData] = useState<GoogleReviewsData>(
        initialData ?? {
            reviews: [],
            averageRating: 5.0,
            totalReviews: 0,
            googleMapsUrl: DEFAULT_GMAPS_URL,
        }
    );
    const [isLoading, setIsLoading] = useState(
        !initialData || initialData.reviews.length === 0
    );
    const [activeIndex, setActiveIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [popoverOpen, setPopoverOpen] = useState(false);

    useEffect(() => {
        if (initialData && initialData.reviews.length > 0) return;

        let active = true;
        async function loadReviews() {
            try {
                const res = await fetch("/api/reviews");
                if (!res.ok) return;
                const json = (await res.json()) as GoogleReviewsData;
                if (active && Array.isArray(json.reviews) && json.reviews.length > 0) {
                    setData(json);
                    setActiveIndex(0);
                }
            } catch (error) {
                console.error("Failed to load Google Maps reviews:", error);
            } finally {
                if (active) setIsLoading(false);
            }
        }

        loadReviews();
        return () => {
            active = false;
        };
    }, [initialData]);

    const reviews = data.reviews;
    const totalCount = reviews.length;

    const prev = useCallback(() => {
        if (totalCount <= 1) return;
        setPopoverOpen(false);
        setActiveIndex((i) => (i - 1 + totalCount) % totalCount);
    }, [totalCount]);

    const next = useCallback(() => {
        if (totalCount <= 1) return;
        setPopoverOpen(false);
        setActiveIndex((i) => (i + 1) % totalCount);
    }, [totalCount]);

    useEffect(() => {
        if (paused || popoverOpen || totalCount <= 1) return;
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [paused, popoverOpen, next, totalCount]);

    if (!isLoading && totalCount === 0) {
        return null;
    }

    const active = reviews[activeIndex] ?? reviews[0];

    return (
        <section
            className="py-12 lg:py-16 bg-background"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-2">
                            Ulasan Google Maps
                        </p>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                            Apa Kata Mereka?
                        </h2>
                    </div>

                    <a
                        href={data.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-fit"
                    >
                        <span className="inline-flex items-center gap-1 font-semibold text-foreground tabular-nums">
                            <Star className="size-3.5 fill-foreground text-foreground" />
                            {data.averageRating.toFixed(1)}
                        </span>
                        <span>
                            {data.totalReviews > 0
                                ? `(${data.totalReviews} ulasan) di Google Maps`
                                : "di Google Maps"}
                        </span>
                        <ArrowUpRight className="size-3.5" />
                    </a>
                </div>

                {/* Single-Focus Editorial Quote */}
                <div className="max-w-4xl">
                    {isLoading || !active ? (
                        <div className="min-h-[200px] sm:min-h-[220px] flex flex-col justify-center space-y-4 animate-pulse">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-muted" />
                                <div className="space-y-1.5">
                                    <div className="h-3.5 w-28 rounded bg-muted" />
                                    <div className="h-3 w-24 rounded bg-muted" />
                                </div>
                            </div>
                            <div className="h-4 w-36 rounded bg-muted" />
                            <div className="h-7 w-full rounded bg-muted" />
                            <div className="h-7 w-3/4 rounded bg-muted" />
                        </div>
                    ) : (
                        <>
                            <div className="min-h-[200px] sm:min-h-[220px] flex flex-col justify-center">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={active.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <AuthorProfileHover
                                            review={active}
                                            onOpenChange={setPopoverOpen}
                                        />

                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="flex items-center gap-0.5">
                                                {Array.from({ length: 5 }).map((_, idx) => (
                                                    <Star
                                                        key={idx}
                                                        className={
                                                            idx < active.rating
                                                                ? "size-3.5 fill-foreground text-foreground"
                                                                : "size-3.5 text-muted-foreground/30"
                                                        }
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-xs text-muted-foreground">·</span>
                                            <span className="text-xs text-muted-foreground">
                                                {active.date}
                                            </span>
                                        </div>

                                        <blockquote className="text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight text-foreground leading-[1.45]">
                                            &ldquo;{active.quote}&rdquo;
                                        </blockquote>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Minimal Controls */}
                            {totalCount > 1 && (
                                <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-border/60">
                                    <span className="text-xs font-mono text-muted-foreground tabular-nums">
                                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                                        {String(totalCount).padStart(2, "0")}
                                    </span>
                                    <div className="flex items-center gap-2.5">
                                        <button
                                            type="button"
                                            onClick={prev}
                                            aria-label="Ulasan sebelumnya"
                                            className="w-9 h-9 rounded-full border border-border hover:border-foreground text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
                                        >
                                            <ArrowLeft className="size-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={next}
                                            aria-label="Ulasan berikutnya"
                                            className="w-9 h-9 rounded-full border border-border hover:border-foreground text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
                                        >
                                            <ArrowRight className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
