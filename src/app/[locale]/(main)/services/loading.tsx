import { ServiceCardSkeleton } from '@/components/shared/cards/service-card';
import { Skeleton } from '@/components/ui/skeleton';

export default function ServicesLoading() {
  return (
    <main className="min-h-screen">
      {/* Hero Skeleton */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border bg-white">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <Skeleton className="h-12 lg:h-16 w-3/4 mx-auto mb-6" />
          <Skeleton className="h-6 w-1/2 mx-auto" />
        </div>
      </div>

      {/* Grid Skeleton */}
      <section className="relative py-24 bg-muted/50 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-full">
                <ServiceCardSkeleton />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
