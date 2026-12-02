import { describe, expect, it } from "vitest";
import { campaignSchema } from "@/lib/campaign-form";

const supporter = {
  EMAIL: "supporter@example.com",
  FIRSTNAME: "",
  INF_POSTCODE: "",
  INF_LOST_APD: "",
  INF_AIRLINE: "",
  INF_STORY: "",
  OPT_IN: "1",
};

describe("Campaign consent and input", () => {
  it("requires campaign consent with value 1", () => {
    expect(campaignSchema.safeParse({ ...supporter, OPT_IN: undefined }).success).toBe(false);
    expect(campaignSchema.safeParse({ ...supporter, OPT_IN: "0" }).success).toBe(false);
    expect(campaignSchema.safeParse(supporter).success).toBe(true);
  });
  it("requires a valid email address", () => {
    expect(campaignSchema.safeParse({ ...supporter, EMAIL: "" }).success).toBe(false);
    expect(campaignSchema.safeParse({ ...supporter, EMAIL: "not-an-email" }).success).toBe(false);
  });
  it("allows 1000 story characters and rejects 1001", () => {
    expect(campaignSchema.safeParse({ ...supporter, INF_STORY: "x".repeat(1000) }).success).toBe(true);
    expect(campaignSchema.safeParse({ ...supporter, INF_STORY: "x".repeat(1001) }).success).toBe(false);
  });
  it("accepts only the supplied APD option values, including the optional blank", () => {
    for (const value of ["", "1", "2", "3"]) {
      expect(campaignSchema.safeParse({ ...supporter, INF_LOST_APD: value }).success).toBe(true);
    }
    expect(campaignSchema.safeParse({ ...supporter, INF_LOST_APD: "4" }).success).toBe(false);
  });
  it("leaves all extra permissions optional and accepts checked value 1", () => {
    const parsed = campaignSchema.parse(supporter);
    expect(parsed.INF_QUOTE_OK).toBeUndefined();
    expect(parsed.INF_APD_LAUNCH).toBeUndefined();
    expect(parsed.INF_ARN_NEWS).toBeUndefined();
    for (const name of ["INF_QUOTE_OK", "INF_APD_LAUNCH", "INF_ARN_NEWS"]) {
      expect(campaignSchema.safeParse({ ...supporter, [name]: "1" }).success).toBe(true);
      expect(campaignSchema.safeParse({ ...supporter, [name]: "yes" }).success).toBe(false);
    }
  });
});