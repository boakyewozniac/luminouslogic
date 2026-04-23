"use client";

import { useState } from "react";
import Image from "next/image";
import { Photo } from "@/db/schema";
import { cn } from "@/lib/utils";
import { keyToUrl } from "@/modules/s3/lib/key-to-url";

interface PortfolioPhotoCardProps {
  photo: Photo;
}

export function PortfolioPhotoCard({ photo }: PortfolioPhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const imageUrl = keyToUrl(photo.url);

  return (
    <div
      className="break-inside-avoid mb-4 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-lg bg-muted" style={{ aspectRatio: String(photo.aspectRatio || 1) }}>
        <Image
          src={imageUrl}
          alt={photo.title}
          fill
          className={cn(
            "object-cover transition-all duration-300",
            isLoaded ? "opacity-100" : "opacity-0",
            isHovered ? "scale-105" : "scale-100"
          )}
          onLoad={() => setIsLoaded(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
        />

        {/* Overlay with title on hover */}
        <div
          className={cn(
            "absolute inset-0 bg-black/60 flex items-end p-4 transition-opacity duration-300",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="text-white">
            <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
            {photo.city && photo.country && (
              <p className="text-sm text-white/80">
                {photo.city}, {photo.country}
              </p>
            )}
          </div>
        </div>

        {/* Loading skeleton */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse rounded-lg" />
        )}
      </div>
    </div>
  );
}