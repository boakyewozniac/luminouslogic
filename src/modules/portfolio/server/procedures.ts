import { z } from "zod";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { desc, eq, and, isNotNull } from "drizzle-orm";
import { photos } from "@/db/schema";

export const portfolioRouter = createTRPCRouter({
  getPhotos: baseProcedure
    .input(z.object({ page: z.string().optional() }).optional())
    .query(async ({ ctx, input }) => {
      // Get all portfolio photos (public only for now)
      const whereClause = input?.page
        ? and(eq(photos.category, "portfolio"), eq(photos.page, input.page), eq(photos.visibility, "public"))
        : and(eq(photos.category, "portfolio"), eq(photos.visibility, "public"));

      const portfolioPhotos = await ctx.db
        .select()
        .from(photos)
        .where(whereClause)
        .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt));

      // TEMP: If no portfolio photos, return all public photos for testing
      if (portfolioPhotos.length === 0) {
        const allPhotos = await ctx.db
          .select()
          .from(photos)
          .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt))
          .limit(10);
        return allPhotos;
      }

      return portfolioPhotos;
    }),
  getPages: baseProcedure.query(async ({ ctx }) => {
    // Get distinct pages for portfolio category
    const pages = await ctx.db
      .selectDistinct({ page: photos.page })
      .from(photos)
      .where(and(eq(photos.category, "portfolio"), isNotNull(photos.page)))
      .orderBy(photos.page);

    return pages.map(p => p.page).filter(Boolean);
  }),
});