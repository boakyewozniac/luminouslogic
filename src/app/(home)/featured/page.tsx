import { Suspense } from "react";
import { trpc } from "@/trpc/server";
import { getQueryClient } from "@/trpc/server";
import { ErrorBoundary } from "react-error-boundary";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { FeaturedView, LoadingStatus } from "@/modules/featured/ui/views/featured-view";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Featured",
  description:
    "Explore featured photography selected for visual impact, storytelling, and memorable moments.",
};

const page = () => {
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.featured.getPhotos.queryOptions({ page: undefined }));
  void queryClient.prefetchQuery(trpc.featured.getPages.queryOptions());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<LoadingStatus />}>
        <ErrorBoundary fallback={<p>Error</p>}>
          <FeaturedView />
        </ErrorBoundary>
      </Suspense>
    </HydrationBoundary>
  );
};

export default page;
