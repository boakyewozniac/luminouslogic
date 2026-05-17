import { z } from "zod";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { desc, eq, and, isNotNull } from "drizzle-orm";
import { photos } from "@/db/schema";
import { TRPCError } from "@trpc/server";

export const portraitsRouter = createTRPCRouter({
  getCitySets: baseProcedure
    .input(z.object({ page: z.string().optional() }).optional())
    .query(async ({ ctx, input }) => {
      // Get all unique cities that have portrait photos
      const whereClause = input?.page
        ? and(eq(photos.category, "portraits"), eq(photos.page, input.page), eq(photos.visibility, "public"))
        : and(eq(photos.category, "portraits"), eq(photos.visibility, "public"));

      const cityDataRaw = await ctx.db
        .selectDistinct({
          city: photos.city,
          country: photos.country,
          countryCode: photos.countryCode,
        })
        .from(photos)
        .where(whereClause)
        .orderBy(photos.city);

      // Filter out null cities
      const cityData = cityDataRaw.filter(cityInfo => cityInfo.city !== null);

      // For each city, get the cover photo (most recent) and count of photos
      const citySets = await Promise.all(
        cityData.map(async (cityInfo) => {
          const coverWhere = input?.page
            ? and(
                eq(photos.city, cityInfo.city!),
                eq(photos.category, "portraits"),
                eq(photos.page, input.page),
                eq(photos.visibility, "public")
              )
            : and(
                eq(photos.city, cityInfo.city!),
                eq(photos.category, "portraits"),
                eq(photos.visibility, "public")
              );

          const [coverPhoto] = await ctx.db
            .select()
            .from(photos)
            .where(coverWhere)
            .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt))
            .limit(1);

          const photoCount = await ctx.db
            .$count(photos, coverWhere);

          return {
            id: `${cityInfo.city}-portraits`,
            city: cityInfo.city,
            country: cityInfo.country,
            countryCode: cityInfo.countryCode,
          coverPhoto: coverPhoto || null,
          photos: [], // We'll populate this when needed
          photoCount,
          updatedAt: coverPhoto?.updatedAt || new Date(),
        };
      })
    );

    return citySets.filter(set => set.photoCount > 0);
  }),

  getPages: baseProcedure.query(async ({ ctx }) => {
    // Get distinct pages for portraits category
    const pages = await ctx.db
      .selectDistinct({ page: photos.page })
      .from(photos)
      .where(and(eq(photos.category, "portraits"), isNotNull(photos.page)))
      .orderBy(photos.page);

    return pages.map(p => p.page).filter(Boolean);
  }),

  getOne: baseProcedure
    .input(
      z.object({
        city: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { city } = input;

      // Get all portrait photos in this city
      const cityPhotos = await ctx.db
        .select()
        .from(photos)
        .where(and(
          eq(photos.city, city),
          eq(photos.category, "portraits"),
          eq(photos.visibility, "public")
        ))
        .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt));

      if (cityPhotos.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "No portraits found for this city",
        });
      }

      // Get city info from the first photo
      const cityInfo = {
        city: cityPhotos[0].city,
        country: cityPhotos[0].country,
        countryCode: cityPhotos[0].countryCode,
      };

      return {
        ...cityInfo,
        photos: cityPhotos,
      };
    }),
});