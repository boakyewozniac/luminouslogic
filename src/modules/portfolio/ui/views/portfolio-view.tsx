"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { PortfolioPhotoCard } from "../components/portfolio-photo-card";

export function PortfolioView() {
  const trpc = useTRPC();
  const { data: photos } = useSuspenseQuery(
    trpc.portfolio.getPhotos.queryOptions()
  );

  if (photos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
          <p className="text-muted-foreground">
            No portfolio photos yet. Upload some photos to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated collection of my best work, showcasing moments and stories
            from around the world.
          </p>
        </div>

        {/* Pinterest-style masonry grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {photos.map((photo) => (
            <PortfolioPhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      </div>
    </div>
  );
}