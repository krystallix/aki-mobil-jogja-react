import HomeLayout from "@/components/layouts/home-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function ArtikelDetailLoading() {
    return (
        <HomeLayout>
            <article className="pt-24 pb-16 lg:pt-28 lg:pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 mb-6">
                        <Skeleton className="h-3.5 w-14" />
                        <Skeleton className="h-3.5 w-3" />
                        <Skeleton className="h-3.5 w-16" />
                        <Skeleton className="h-3.5 w-3" />
                        <Skeleton className="h-3.5 w-44" />
                    </div>

                    {/* Meta & Title */}
                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3">
                            <Skeleton className="h-6 w-24 rounded-full" />
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-4 w-20" />
                        </div>
                        <Skeleton className="h-10 sm:h-12 w-full" />
                        <Skeleton className="h-10 sm:h-12 w-3/4" />
                    </div>

                    {/* Featured Cover Image */}
                    <Skeleton className="aspect-[16/9] w-full rounded-2xl mb-10" />

                    {/* Article Prose Lines */}
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-11/12" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/5" />
                        <Skeleton className="h-7 w-64 mt-6" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </div>
            </article>
        </HomeLayout>
    );
}
