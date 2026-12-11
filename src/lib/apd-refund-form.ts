import { z } from "zod";

export const apdRefundSchema = z.object({
  EMAIL: z.string().trim().email("Please enter a valid email address."),
  APD_ARN_NEWS: z.literal("1").optional(),
});
