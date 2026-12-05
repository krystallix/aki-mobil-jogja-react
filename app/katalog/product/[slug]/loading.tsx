import HomeLayout from "@/components/layouts/home-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailLoading() {
    return (
        <HomeLayout>
            <div className="pt-24 pb-16 lg:pt-28 lg:pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 mb-6">
                        <Skeleton className="h-3.5 w-14" />
                        <Skeleton className="h-3.5 w-3" />
                        <Skeleton className="h-3.5 w-16" />
                        <Skeleton className="h-3.5 w-3" />
                        <Skeleton className="h-3.5 w-40" />
                    </div>

                    {/* Main 2-column Product Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
                        {/* Image Studio Box */}
                        <div className="lg:col-span-6">
                            <Skeleton className="aspect-square w-full rounded-3xl" />
                        </div>

                        {/* Product Info */}
                        <div className="lg:col-span-6 flex flex-col gap-5">
                            <div className="flex items-center gap-2">
                                <Skeleton className="h-6 w-20 rounded-full" />
                                <Skeleton className="h-6 w-24 rounded-full" />
                            </div>
                            <div className="space-y-2.5">
                                <Skeleton className="h-9 w-full" />
                                <Skeleton className="h-9 w-2/3" />
                            </div>

                            {/* Spec Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-4 border-y border-border/60">
                                {Array.from({ length: 6 }).map((_, idx) => (
                                    <div key={idx} className="rounded-xl border border-border/50 p-3 space-y-2">
                                        <Skeleton className="h-3 w-16" />
                                        <Skeleton className="h-5 w-20" />
                                    </div>
                                ))}
                            </div>

                            {/* Vehicle Compatibility */}
                            <div className="space-y-2.5">
                                <Skeleton className="h-4 w-44" />
                                <div className="flex flex-wrap gap-2">
                                    {Array.from({ length: 6 }).map((_, idx) => (
                                        <Skeleton key={idx} className="h-7 w-24 rounded-full" />
                                    ))}
                                </div>
                            </div>

                            {/* CTA Button */}
                            <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                <Skeleton className="h-12 flex-1 rounded-xl" />
                                <Skeleton className="h-12 sm:w-40 rounded-xl" />
                            </div>
                        </div>
                    </div>

                    {/* Related Products */}
                    <div className="space-y-5">
                        <Skeleton className="h-7 w-48" />
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Array.from({ length: 4 }).map((_, idx) => (
                                <div key={idx} className="rounded-2xl border border-border/60 overflow-hidden">
                                    <Skeleton className="aspect-[4/3] w-full rounded-none" />
                                    <div className="p-4 space-y-2">
                                        <Skeleton className="h-3 w-16" />
                                        <Skeleton className="h-4 w-full" />
                                        <Skeleton className="h-4 w-2/3" />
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
