import DashboardLayout from "@/components/layouts/dashboard-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardKatalogLoading() {
    return (
        <DashboardLayout>
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8 w-full">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-border/60">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-52" />
                        <Skeleton className="h-4 w-96 max-w-full" />
                    </div>
                    <Skeleton className="h-10 w-36 rounded-xl" />
                </div>

                {/* Filter / Search Row */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <Skeleton className="h-10 flex-1 rounded-xl" />
                    <Skeleton className="h-10 w-full sm:w-40 rounded-xl" />
                    <Skeleton className="h-10 w-full sm:w-40 rounded-xl" />
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="rounded-2xl border border-border/60 bg-card overflow-hidden flex flex-col"
                        >
                            <Skeleton className="aspect-[4/3] w-full rounded-none" />
                            <div className="p-4 space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <Skeleton className="h-4 w-16 rounded-full" />
                                    <Skeleton className="h-4 w-14 rounded-full" />
                                </div>
                                <Skeleton className="h-5 w-full" />
                                <Skeleton className="h-4 w-2/3" />
                                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/50">
                                    <div className="space-y-1">
                                        <Skeleton className="h-3 w-14" />
                                        <Skeleton className="h-4 w-20" />
                                    </div>
                                    <div className="space-y-1">
                                        <Skeleton className="h-3 w-14" />
                                        <Skeleton className="h-4 w-20" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
