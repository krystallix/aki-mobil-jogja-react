export const GMAPS_REVIEWS_URL = "https://maps.app.goo.gl/5HMELaoS5FQHydRcA";
const GMAPS_API_ENDPOINT = "https://api-gmaps.arkane.my.id/api/v1/reviews";

interface RawGmapsReview {
    review_id: string;
    time?: {
        published?: string | null;
        last_edited?: string | null;
    };
    author?: {
        name?: string | null;
        avatar_url?: string | null;
        profile_url?: string | null;
        url?: string | null;
        id?: string | null;
        reviews_count?: number | null;
        photos_count?: number | null;
        is_local_guide?: boolean | null;
    };
    review?: {
        rating?: number | null;
        text?: string | null;
        language?: string | null;
    };
    response?: {
        text?: string | null;
        time?: {
            published?: string | null;
            last_edited?: string | null;
        };
    } | null;
}

interface RawGmapsResponse {
    success: boolean;
    cached?: boolean;
    count?: number;
    data?: RawGmapsReview[];
    error?: string;
}

export interface GoogleReview {
    id: string;
    name: string;
    rating: number;
    quote: string;
    date: string;
    publishedAt: number | null;
    authorUrl: string | null;
    avatarUrl: string | null;
    reviewsCount: number | null;
    photosCount: number | null;
    isLocalGuide: boolean;
}

export interface GoogleReviewsData {
    reviews: GoogleReview[];
    averageRating: number;
    totalReviews: number;
    googleMapsUrl: string;
}

function formatRelativeDateId(timestampMs: number | null): string {
    if (!timestampMs || Number.isNaN(timestampMs)) return "Ulasan Google Maps";

    const diffMs = Date.now() - timestampMs;
    if (diffMs < 0) return "Baru saja";

    const minutes = Math.floor(diffMs / 60_000);
    if (minutes < 60) return minutes <= 1 ? "Baru saja" : `${minutes} menit lalu`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam lalu`;

    const days = Math.floor(hours / 24);
    if (days < 7) return days === 1 ? "1 hari lalu" : `${days} hari lalu`;

    const weeks = Math.floor(days / 7);
    if (days < 30) return `${weeks} minggu lalu`;

    const months = Math.floor(days / 30);
    if (days < 365) return `${months} bulan lalu`;

    const years = Math.floor(days / 365);
    return `${years} tahun lalu`;
}

function parseTimestamp(raw?: string | null): number | null {
    if (!raw) return null;
    const numeric = Number(raw);
    if (Number.isFinite(numeric) && numeric > 0) {
        // Handle both seconds and milliseconds epoch
        return numeric < 1e12 ? numeric * 1000 : numeric;
    }
    const parsed = Date.parse(raw);
    return Number.isNaN(parsed) ? null : parsed;
}

export async function fetchGoogleReviews(
    mapsUrl: string = GMAPS_REVIEWS_URL
): Promise<GoogleReviewsData> {
    const emptyResult: GoogleReviewsData = {
        reviews: [],
        averageRating: 5.0,
        totalReviews: 0,
        googleMapsUrl: mapsUrl,
    };

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.warn("[gmaps-reviews] API_KEY is not set in environment.");
        return emptyResult;
    }

    try {
        const endpoint = new URL(GMAPS_API_ENDPOINT);
        endpoint.searchParams.set("url", mapsUrl);

        const res = await fetch(endpoint.toString(), {
            headers: {
                "x-api-key": apiKey,
                Accept: "application/json",
            },
            ...(process.env.NODE_ENV === "development"
                ? { cache: "no-store" as const }
                : { next: { revalidate: 1800, tags: ["gmaps-reviews"] } }),
            signal: AbortSignal.timeout(10_000),
        });

        if (!res.ok) {
            console.error(`[gmaps-reviews] API error: ${res.status} ${res.statusText}`);
            return emptyResult;
        }

        const json = (await res.json()) as RawGmapsResponse;
        if (!json.success || !Array.isArray(json.data)) {
            console.error("[gmaps-reviews] Unexpected API response:", json.error);
            return emptyResult;
        }

        const rawItems = json.data;
        const ratings = rawItems
            .map((item) => item.review?.rating)
            .filter((r): r is number => typeof r === "number" && r >= 1 && r <= 5);

        const averageRating =
            ratings.length > 0
                ? Math.round((ratings.reduce((sum, r) => sum + r, 0) / ratings.length) * 10) / 10
                : 5.0;

        const reviews: GoogleReview[] = rawItems
            .filter((item) => Boolean(item.review?.text?.trim()))
            .map((item) => {
                const publishedAt = parseTimestamp(item.time?.published);
                return {
                    id: item.review_id,
                    name: item.author?.name?.trim() || "Pelanggan Google Maps",
                    rating:
                        typeof item.review?.rating === "number" &&
                        item.review.rating >= 1 &&
                        item.review.rating <= 5
                            ? Math.round(item.review.rating)
                            : 5,
                    quote: item.review!.text!.trim(),
                    date: formatRelativeDateId(publishedAt),
                    publishedAt,
                    authorUrl: item.author?.url || null,
                    avatarUrl: item.author?.avatar_url || item.author?.profile_url || null,
                    reviewsCount:
                        typeof item.author?.reviews_count === "number"
                            ? item.author.reviews_count
                            : null,
                    photosCount:
                        typeof item.author?.photos_count === "number"
                            ? item.author.photos_count
                            : null,
                    isLocalGuide: Boolean(item.author?.is_local_guide),
                };
            })
            .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0));

        return {
            reviews,
            averageRating,
            totalReviews: rawItems.length,
            googleMapsUrl: mapsUrl,
        };
    } catch (error) {
        console.error("[gmaps-reviews] Failed to fetch reviews:", error);
        return emptyResult;
    }
}
