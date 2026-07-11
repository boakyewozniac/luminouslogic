import { Suspense } from "react";
import { PhotoJournalismView } from "@/modules/photo-journalism/ui/views/photo-journalism-view";
import { Skeleton } from "@/components/ui/skeleton";

export default function PhotoJournalismPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-8">
              <Skeleton className="h-12 w-72 mx-auto mb-4" />
              <Skeleton className="h-6 w-96 mx-auto" />
            </div>
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="h-64 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <PhotoJournalismView />
    </Suspense>
  );
}
