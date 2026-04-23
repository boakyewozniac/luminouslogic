import { z } from "zod";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { desc, eq, and, isNotNull } from "drizzle-orm";
import { photos } from "@/db/schema";
import { TRPCError } from "@trpc/server";

export const portraitsRouter = createTRPCRouter({
  getCitySets: baseProcedure.query(async ({ ctx }) => {
    // Get all unique cities that have portrait photos
    const cityDataRaw = await ctx.db
      .selectDistinct({
        city: photos.city,
        country: photos.country,
        countryCode: photos.countryCode,
      })
      .from(photos)
      .where(and(eq(photos.category, "portraits"), eq(photos.visibility, "public")))
      .orderBy(photos.city);

    // Filter out null cities
    const cityData = cityDataRaw.filter(cityInfo => cityInfo.city !== null);

    // For each city, get the cover photo (most recent) and count of photos
    const citySets = await Promise.all(
      cityData.map(async (cityInfo) => {
        const [coverPhoto] = await ctx.db
          .select()
          .from(photos)
          .where(
            and(
              eq(photos.city, cityInfo.city!),
              eq(photos.category, "portraits"),
              eq(photos.visibility, "public")
            )
          )
          .orderBy(desc(photos.dateTimeOriginal), desc(photos.createdAt))
          .limit(1);

        const photoCount = await ctx.db
          .$count(photos, and(
            eq(photos.city, cityInfo.city!),
            eq(photos.category, "portraits"),
            eq(photos.visibility, "public")
          ));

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