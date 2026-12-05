import HomeLayout from "@/components/layouts/home-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function ArtikelLoading() {
    return (
        <HomeLayout>
            <div className="pt-24 pb-8 lg:pt-28 lg:pb-10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="max-w-2xl space-y-3">
                        <Skeleton className="h-10 sm:h-12 w-80 rounded-xl" />
                        <Skeleton className="h-4 w-full max-w-xl" />
                        <Skeleton className="h-4 w-3/4 max-w-md" />
                    </div>
                </div>
            </div>

            <div className="pb-16 lg:pb-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-8">
                    {/* Search Bar */}
                    <Skeleton className="h-11 w-full rounded-xl" />

                    {/* Main Content + Right Category Sidebar */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-8 space-y-8">
                            {/* Featured Bento Card */}
                            <div className="rounded-2xl border border-border/60 overflow-hidden">
                                <Skeleton className="aspect-[16/9] w-full rounded-none" />
                                <div className="p-6 space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Skeleton className="h-5 w-20 rounded-full" />
                                        <Skeleton className="h-4 w-24" />
                                    </div>
                                    <Skeleton className="h-7 w-full" />
                                    <Skeleton className="h-7 w-4/5" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                            </div>

                            {/* 2-Column Article Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {Array.from({ length: 4 }).map((_, idx) => (
                                    <div key={idx} className="rounded-2xl border border-border/60 overflow-hidden">
                                        <Skeleton className="aspect-[16/10] w-full rounded-none" />
                                        <div className="p-5 space-y-2.5">
                                            <Skeleton className="h-3.5 w-20" />
                                            <Skeleton className="h-5 w-full" />
                                            <Skeleton className="h-5 w-3/4" />
                                            <Skeleton className="h-3.5 w-full" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Category Sidebar */}
                        <aside className="lg:col-span-4 space-y-4">
                            <div className="rounded-2xl border border-border/60 p-5 space-y-3">
                                <Skeleton className="h-5 w-28" />
                                <div className="space-y-2.5 pt-2">
                                    {Array.from({ length: 6 }).map((_, idx) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <Skeleton className="h-4 w-32" />
                                            <Skeleton className="h-4 w-6 rounded-full" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </HomeLayout>
    );
}
