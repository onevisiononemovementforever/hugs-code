import { z } from "zod";

export const campaignSchema = z.object({
  EMAIL: z.string().trim().email("Enter a valid email address.").max(255),
  FIRSTNAME: z.string().trim().max(200),
  INF_POSTCODE: z.string().trim().max(200),
  INF_LOST_APD: z.enum(["", "1", "2", "3"]),
  INF_AIRLINE: z.string().trim().max(200),
  INF_STORY: z.string().max(1000, "Keep your story to 1,000 characters or fewer."),
  OPT_IN: z.literal("1", { errorMap: () => ({ message: "Please agree to join the campaign." }) }),
  INF_QUOTE_OK: z.literal("1").optional(),
  INF_APD_LAUNCH: z.literal("1").optional(),
  INF_ARN_NEWS: z.literal("1").optional(),
});