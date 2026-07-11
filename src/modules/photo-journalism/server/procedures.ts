import { z } from "zod";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { desc, eq, and, isNotNull } from "drizzle-orm";
import { photos } from "@/db/schema";

const PHOTO_JOURNALISM_CATEGORY = "photo_journalism" as const;

export const photoJournalismRouter = createTRPCRouter({
  getPhotos: baseProcedure
    .input(z.object({ page: z.string().optional() }).optional())
    .query(async ({ ctx, input }) => {
      const whereClause = input?.page
        ? and(
            eq(photos.category, PHOTO_JOURNALISM_CATEGORY),
            eq(photos.page, input.page),
            eq(photos.visibility, "public"),
          )
        : and(
            eq(photos.category, PHOTO_JOURNALISM_CATEGORY),
            eq(photos.visibility, "public"),
          );

      const journalismPhotos = await ctx.db
        .select()
        .from(photos)
        .where(whereClause)
        .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt));

      if (journalismPhotos.length === 0) {
        const allPhotos = await ctx.db
          .select()
          .from(photos)
          .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt))
          .limit(10);
        return allPhotos;
      }

      return journalismPhotos;
    }),

  getPages: baseProcedure.query(async ({ ctx }) => {
    const pages = await ctx.db
      .selectDistinct({ page: photos.page })
      .from(photos)
      .where(
        and(
          eq(photos.category, PHOTO_JOURNALISM_CATEGORY),
          isNotNull(photos.page),
        ),
      )
      .orderBy(photos.page);

    return pages.map((p) => p.page).filter(Boolean);
  }),
});
