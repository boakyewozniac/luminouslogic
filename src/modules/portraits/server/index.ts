import { createTRPCRouter } from "@/trpc/init";
import { portraitsRouter } from "./procedures";

export const portraits = createTRPCRouter({
  portraits: portraitsRouter,
});