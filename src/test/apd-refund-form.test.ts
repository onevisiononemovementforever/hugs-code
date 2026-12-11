import { describe, expect, it } from "vitest";
import { apdRefundSchema } from "@/lib/apd-refund-form";

describe("APD REFUND launch sign-up", () => {
  it("requires a valid email address", () => {
    expect(apdRefundSchema.safeParse({ EMAIL: "" }).success).toBe(false);
    expect(apdRefundSchema.safeParse({ EMAIL: "not-an-email" }).success).toBe(false);
    expect(apdRefundSchema.safeParse({ EMAIL: "passenger@example.com" }).success).toBe(true);
  });

  it("allows sign-up without news consent and accepts only checked value 1", () => {
    const email = { EMAIL: "passenger@example.com" };
    expect(apdRefundSchema.parse(email).APD_ARN_NEWS).toBeUndefined();
    expect(apdRefundSchema.safeParse({ ...email, APD_ARN_NEWS: "1" }).success).toBe(true);
    expect(apdRefundSchema.safeParse({ ...email, APD_ARN_NEWS: "0" }).success).toBe(false);
  });
});
