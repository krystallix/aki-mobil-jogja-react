
import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

export const SUPABASE_SCHEMA = "akimobiljogja" as const;

export const createClient = () =>
    createBrowserClient(
        supabaseUrl!,
        supabaseKey!,
        {
            db: { schema: SUPABASE_SCHEMA },
        },
    );

export type AppSupabaseClient = ReturnType<typeof createClient>;

// Client khusus server-side yang tidak di-cache oleh Next.js
export const createNoStoreClient = () =>
    createBrowserClient(
        supabaseUrl!,
        supabaseKey!,
        {
            db: { schema: SUPABASE_SCHEMA },
            global: {
                fetch: (url: RequestInfo | URL, options?: RequestInit) =>
                    fetch(url, { ...options, cache: "no-store" }),
            },
        }
    );
