ALTER TABLE "photos" ALTER COLUMN "category" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "photos" ALTER COLUMN "category" SET DEFAULT 'travel'::text;--> statement-breakpoint
DROP TYPE "public"."photo_category";--> statement-breakpoint
CREATE TYPE "public"."photo_category" AS ENUM('travel', 'portraits', 'portfolio');--> statement-breakpoint
ALTER TABLE "photos" ALTER COLUMN "category" SET DEFAULT 'travel'::"public"."photo_category";--> statement-breakpoint
ALTER TABLE "photos" ALTER COLUMN "category" SET DATA TYPE "public"."photo_category" USING "category"::"public"."photo_category";--> statement-breakpoint
ALTER TABLE "photos" ADD COLUMN "page" text;--> statement-breakpoint
CREATE INDEX "page_idx" ON "photos" USING btree ("page");