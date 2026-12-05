import { Skeleton } from "@/components/ui/skeleton";

export default function InvoiceDetailLoading() {
    return (
        <div className="min-h-screen bg-muted/30 py-8 sm:py-12 px-4">
            <div className="max-w-2xl mx-auto space-y-4">
                {/* Action Bar */}
                <div className="flex items-center justify-between">
                    <Skeleton className="h-9 w-28 rounded-lg" />
                    <div className="flex gap-2">
                        <Skeleton className="h-9 w-28 rounded-lg" />
                        <Skeleton className="h-9 w-28 rounded-lg" />
                    </div>
                </div>

                {/* Invoice Card */}
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs">
                    {/* Store Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border/60">
                        <div className="space-y-2">
                            <Skeleton className="h-7 w-44" />
                            <Skeleton className="h-3.5 w-60" />
                            <Skeleton className="h-3.5 w-48" />
                        </div>
                        <div className="space-y-2 sm:text-right">
                            <Skeleton className="h-6 w-28 sm:ml-auto rounded-full" />
                            <Skeleton className="h-4 w-36 sm:ml-auto" />
                            <Skeleton className="h-3.5 w-28 sm:ml-auto" />
                        </div>
                    </div>

                    {/* Customer & Vehicle Meta */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-border/60">
                        <div className="space-y-2">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-3.5 w-32" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-5 w-36" />
                            <Skeleton className="h-3.5 w-28" />
                        </div>
                    </div>

                    {/* Items List */}
                    <div className="space-y-3">
                        <Skeleton className="h-4 w-32" />
                        {[1, 2].map((row) => (
                            <div
                                key={row}
                                className="flex items-center justify-between py-3 border-b border-border/40"
                            >
                                <div className="space-y-1.5">
                                    <Skeleton className="h-4 w-48" />
                                    <Skeleton className="h-3 w-28" />
                                </div>
                                <Skeleton className="h-4 w-24" />
                            </div>
                        ))}
                    </div>

                    {/* Totals */}
                    <div className="pt-2 space-y-2 max-w-xs ml-auto">
                        <div className="flex justify-between">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-4 w-24" />
                        </div>
                        <div className="flex justify-between pt-2 border-t border-border/60">
                            <Skeleton className="h-5 w-24" />
                            <Skeleton className="h-5 w-28" />
                        </div>
                    </div>

                    {/* Warranty Banner */}
                    <Skeleton className="h-20 w-full rounded-xl" />
                </div>
            </div>
        </div>
    );
}
