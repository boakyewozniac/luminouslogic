import { z } from "zod";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { desc, eq, and } from "drizzle-orm";
import { photos } from "@/db/schema";

export const portfolioRouter = createTRPCRouter({
  getPhotos: baseProcedure.query(async ({ ctx }) => {
    // Get all portfolio photos (both public and private - user can view their own)
    const portfolioPhotos = await ctx.db
      .select()
      .from(photos)
      .where(eq(photos.category, "portfolio"))
      .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt));

    return portfolioPhotos;
  }),
});