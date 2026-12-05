import DashboardLayout from "@/components/layouts/dashboard-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
    return (
        <DashboardLayout>
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8 w-full">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-border/60">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-56" />
                        <Skeleton className="h-4 w-80 max-w-full" />
                    </div>
                    <Skeleton className="h-9 w-36 rounded-lg" />
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="rounded-xl border border-border/60 bg-card p-5 space-y-3"
                        >
                            <div className="flex items-center justify-between">
                                <Skeleton className="h-3.5 w-24" />
                                <Skeleton className="h-8 w-8 rounded-lg" />
                            </div>
                            <Skeleton className="h-7 w-32" />
                            <Skeleton className="h-3 w-28" />
                        </div>
                    ))}
                </div>

                {/* Chart + Side Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 rounded-xl border border-border/60 bg-card p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <Skeleton className="h-5 w-44" />
                            <Skeleton className="h-8 w-28 rounded-lg" />
                        </div>
                        <Skeleton className="h-64 w-full rounded-lg" />
                    </div>
                    <div className="lg:col-span-4 rounded-xl border border-border/60 bg-card p-6 space-y-4">
                        <Skeleton className="h-5 w-36" />
                        <div className="space-y-3">
                            {Array.from({ length: 5 }).map((_, idx) => (
                                <div key={idx} className="flex items-center justify-between gap-3">
                                    <div className="space-y-1.5 flex-1">
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="h-3 w-1/2" />
                                    </div>
                                    <Skeleton className="h-5 w-16 rounded-full" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
