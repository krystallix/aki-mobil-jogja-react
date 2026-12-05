import HomeLayout from "@/components/layouts/home-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function RekomendasiAkiLoading() {
    return (
        <HomeLayout>
            <div className="pt-24 pb-16 lg:pt-28 lg:pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-10">
                    {/* Hero Heading */}
                    <div className="text-center max-w-2xl mx-auto space-y-3">
                        <Skeleton className="h-6 w-40 mx-auto rounded-full" />
                        <Skeleton className="h-10 sm:h-12 w-full max-w-lg mx-auto rounded-xl" />
                        <Skeleton className="h-4 w-full max-w-md mx-auto" />
                    </div>

                    {/* Selector Card */}
                    <div className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-28" />
                                <Skeleton className="h-12 w-full rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="h-12 w-full rounded-xl" />
                            </div>
                        </div>

                        {/* Brand Chips Grid */}
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
                            {Array.from({ length: 12 }).map((_, idx) => (
                                <Skeleton key={idx} className="h-20 rounded-xl" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </HomeLayout>
    );
}
