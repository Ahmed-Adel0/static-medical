import { DoctorCardSkeleton } from '@/components/shared/cards/doctor-card';
import { Skeleton } from '@/components/ui/skeleton';

export default function AboutLoading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background/90 to-background/80 pt-24 pb-16">
      <div className="container mx-auto px-4 xl:px-20 text-center mb-8 lg:mb-12">
        <Skeleton className="h-10 lg:h-12 w-1/2 mx-auto mb-4 bg-white/10" />
        <Skeleton className="h-6 w-1/3 mx-auto bg-white/10" />
      </div>
      
      <div className="container mx-auto px-4 xl:px-20">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="w-full lg:w-1/3">
              <DoctorCardSkeleton />
            </div>
            <div className="w-full lg:w-2/3 space-y-6">
              <Skeleton className="h-8 w-3/4 bg-white/10" />
              <Skeleton className="h-24 w-full bg-white/10" />
              <Skeleton className="h-12 w-full bg-white/10" />
              <Skeleton className="h-32 w-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
