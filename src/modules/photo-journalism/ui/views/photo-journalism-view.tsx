"use client";

import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { Photo } from "@/db/schema";
import { PortfolioPhotoCard } from "@/modules/portfolio/ui/components/portfolio-photo-card";
import { PortfolioPhotoModal } from "@/modules/portfolio/ui/components/portfolio-photo-modal";
import { Button } from "@/components/ui/button";

export function PhotoJournalismView() {
  const trpc = useTRPC();
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: photos } = useSuspenseQuery(
    trpc.photoJournalism.getPhotos.queryOptions({
      page: selectedPage || undefined,
    }),
  );

  const { data: pages } = useSuspenseQuery(
    trpc.photoJournalism.getPages.queryOptions(),
  );

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsModalOpen(true);
  };

  if (photos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Photo Journalism</h1>
          <p className="text-muted-foreground">
            No photo journalism work yet. Upload some images to build this section.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Photo Journalism</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A dedicated space for storytelling photography and documentary work.
          </p>
        </div>

        {pages.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            <Button
              variant={selectedPage === null ? "default" : "outline"}
              onClick={() => setSelectedPage(null)}
            >
              All
            </Button>
            {pages.map((page) => (
              <Button
                key={page}
                variant={selectedPage === page ? "default" : "outline"}
                onClick={() => setSelectedPage(page)}
              >
                {page}
              </Button>
            ))}
          </div>
        )}

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {photos.map((photo) => (
            <PortfolioPhotoCard
              key={photo.id}
              photo={photo}
              onPhotoClick={handlePhotoClick}
            />
          ))}
        </div>
      </div>

      <PortfolioPhotoModal
        photo={selectedPhoto}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
