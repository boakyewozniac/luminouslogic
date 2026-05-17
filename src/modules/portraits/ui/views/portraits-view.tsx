"use client";

import { useState } from "react";
import Footer from "@/components/footer";
import { CoverPhoto } from "../components/cover-photo";
import { Introduction } from "../components/introduction";
import { CityItem } from "../components/city-item";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
//@/components/city-item
export const PortraitsView = () => {
  const trpc = useTRPC();
  const [selectedPage, setSelectedPage] = useState<string | null>(null);

  const { data } = useSuspenseQuery(
    trpc.portraits.getCitySets.queryOptions({ page: selectedPage || undefined })
  );

  const { data: pages } = useSuspenseQuery(trpc.portraits.getPages.queryOptions());

  // Initialize with first city directly, no useEffect needed
  const [activeCity, setActiveCity] = useState(() => data?.[0] ?? null);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full">
      <CoverPhoto citySet={activeCity || data[0]} citySets={data} />

      {/* Spacer for fixed left content */}
      <div className="hidden lg:block lg:w-1/2" />

      {/* RIGHT CONTENT - Scrollable */}
      <div className="w-full mt-3 lg:mt-0 lg:w-1/2 space-y-3 pb-3">
        <Introduction />

        {/* Page filters */}
        {pages.length > 0 && (
          <div className="flex flex-wrap gap-2 px-3">
            <Button
              variant={selectedPage === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPage(null)}
            >
              All
            </Button>
            {pages.map((page) => (
              <Button
                key={page}
                variant={selectedPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPage(page)}
              >
                {page}
              </Button>
            ))}
          </div>
        )}

        <div className="space-y-3">
          {data.map((city) => (
            <CityItem key={city.id} city={city} onMouseEnter={setActiveCity} />
          ))}
        </div>
        <Footer />
      </div>
    </div>
  );
};

export const LoadingStatus = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full">
      {/* LEFT CONTENT - Fixed cover photo skeleton */}
      <div className="w-full h-[70vh] lg:w-1/2 lg:fixed lg:top-0 lg:left-0 lg:h-screen p-0 lg:p-3">
        <Skeleton className="w-full h-full rounded-xl" />
      </div>

      {/* RIGHT CONTENT - Skeleton for content */}
      <div className="w-full lg:w-1/2 lg:ml-auto space-y-3 p-3">
        {/* Introduction skeleton */}
        <Skeleton className="h-32 w-full rounded-xl" />

        {/* City items skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
};