import { describe, expect, it } from "vitest";
import { getDomainConfig } from "./domain-config";

describe("getDomainConfig", () => {
  it("defaults localhost to Madeira Canyon Homes", () => {
    const config = getDomainConfig("localhost:3000");
    expect(config.domain).toBe("madeiracanyonhomes.com");
    expect(config.heroHeadline).toMatch(/Madeira Canyon/i);
    expect(config.heroHeadline).not.toMatch(/Las Vegas Homes for Sale/i);
  });

  it("keeps explicit Madeira host", () => {
    expect(getDomainConfig("www.madeiracanyonhomes.com").neighborhood).toBe(
      "Madeira Canyon",
    );
  });
});
