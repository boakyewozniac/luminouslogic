"use client";

import { ResponsiveModal } from "@/components/responsive-modal";
import BlurImage from "@/components/blur-image";
import { Photo } from "@/db/schema";
import { keyToUrl } from "@/modules/s3/lib/key-to-url";
import { X } from "lucide-react";

interface PortfolioPhotoModalProps {
  photo: Photo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PortfolioPhotoModal({
  photo,
  open,
  onOpenChange,
}: PortfolioPhotoModalProps) {
  if (!photo) return null;

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title={photo.title}
      className="max-w-5xl w-full"
    >
      <div className="space-y-4">
        {/* Main image */}
        <div
          className="relative w-full rounded-lg overflow-hidden bg-muted"
          style={{ aspectRatio: String(photo.aspectRatio || 1) }}
        >
          <BlurImage
            src={keyToUrl(photo.url)}
            alt={photo.title}
            fill
            blurhash={photo.blurData}
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Photo details */}
        <div className="space-y-3 pb-4">
          <div>
            <h2 className="text-2xl font-bold">{photo.title}</h2>
            {photo.city && photo.country && (
              <p className="text-sm text-muted-foreground">
                {photo.city}, {photo.country}
              </p>
            )}
          </div>

          {photo.description && (
            <div>
              <h3 className="font-semibold mb-1">Description</h3>
              <p className="text-sm">{photo.description}</p>
            </div>
          )}

          {/* Camera details */}
          <div>
            <h3 className="font-semibold mb-2">Camera Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {photo.make && (
                <div>
                  <span className="text-muted-foreground">Camera</span>
                  <p>{photo.make} {photo.model}</p>
                </div>
              )}
              {photo.lensModel && (
                <div>
                  <span className="text-muted-foreground">Lens</span>
                  <p>{photo.lensModel}</p>
                </div>
              )}
              {photo.focalLength && (
                <div>
                  <span className="text-muted-foreground">Focal Length</span>
                  <p>{photo.focalLength}mm</p>
                </div>
              )}
              {photo.fNumber && (
                <div>
                  <span className="text-muted-foreground">Aperture</span>
                  <p>ƒ/{photo.fNumber}</p>
                </div>
              )}
              {photo.iso && (
                <div>
                  <span className="text-muted-foreground">ISO</span>
                  <p>{photo.iso}</p>
                </div>
              )}
              {photo.exposureTime && (
                <div>
                  <span className="text-muted-foreground">Shutter Speed</span>
                  <p>1/{Math.round(1 / photo.exposureTime)}s</p>
                </div>
              )}
              {photo.dateTimeOriginal && (
                <div className="col-span-2">
                  <span className="text-muted-foreground">Date Taken</span>
                  <p>
                    {new Date(photo.dateTimeOriginal).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ResponsiveModal>
  );
}
