import HomeLayout from "@/components/layouts/home-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function KatalogLoading() {
    return (
        <HomeLayout>
            <div className="pt-24 pb-16 lg:pt-28 lg:pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    {/* Header */}
                    <div className="mb-8 space-y-3 max-w-2xl">
                        <Skeleton className="h-10 sm:h-12 w-72 rounded-xl" />
                        <Skeleton className="h-4 w-full max-w-lg" />
                    </div>

                    {/* Search & Sort Bar */}
                    <div className="flex flex-col sm:flex-row gap-3 mb-8">
                        <Skeleton className="h-11 flex-1 rounded-xl" />
                        <Skeleton className="h-11 w-full sm:w-44 rounded-xl" />
                    </div>

                    {/* Sidebar + Product Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left Filter Sidebar */}
                        <aside className="hidden lg:block lg:col-span-3 space-y-6">
                            {[1, 2, 3].map((group) => (
                                <div key={group} className="space-y-3 pb-5 border-b border-border/60">
                                    <Skeleton className="h-4 w-28" />
                                    <div className="space-y-2.5">
                                        {[1, 2, 3, 4].map((item) => (
                                            <div key={item} className="flex items-center gap-2.5">
                                                <Skeleton className="h-4 w-4 rounded" />
                                                <Skeleton className="h-3.5 w-32" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </aside>

                        {/* Product Cards Grid */}
                        <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                            {Array.from({ length: 9 }).map((_, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-2xl border border-border/60 bg-card overflow-hidden flex flex-col"
                                >
                                    <Skeleton className="aspect-[4/3] w-full rounded-none" />
                                    <div className="p-4 space-y-2.5 flex-1 flex flex-col">
                                        <Skeleton className="h-3 w-16" />
                                        <Skeleton className="h-4 w-full" />
                                        <Skeleton className="h-4 w-3/4" />
                                        <div className="flex gap-1.5 pt-2 mt-auto">
                                            <Skeleton className="h-6 w-14 rounded-md" />
                                            <Skeleton className="h-6 w-16 rounded-md" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </HomeLayout>
    );
}
