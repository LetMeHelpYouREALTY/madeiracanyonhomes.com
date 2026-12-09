import { describe, expect, it } from "vitest";
import { generateImageObjectSchema, getHero } from "./hero-images";

describe("generateImageObjectSchema", () => {
  it("emits a URL for brand-image license (Google Image metadata)", () => {
    const schema = generateImageObjectSchema(getHero("madeiraCanyon"));

    expect(schema.license).toMatch(/^https:\/\//);
    expect(schema.license).toBe(
      "https://www.madeiracanyonhomes.com/photo-credits",
    );
    expect(schema.acquireLicensePage).toBe(
      "https://www.madeiracanyonhomes.com/photo-credits",
    );
    expect(schema.license).not.toContain("#");
    expect(schema.license).not.toMatch(/All rights reserved/i);
  });

  it("keeps Creative Commons license URLs for Wikimedia heroes", () => {
    const schema = generateImageObjectSchema(getHero("skyline"));

    expect(schema.license).toMatch(/^https:\/\/creativecommons\.org\//);
    expect(isHttpUrl(schema.acquireLicensePage as string)).toBe(true);
  });

  it("strips fragments from license URLs (GSC Invalid URL in field license)", () => {
    // Use a src that is not in imageCredits so withCredit cannot overwrite licenseUrl.
    const schema = generateImageObjectSchema({
      src: "/images/hero/unregistered-test-hero.jpg",
      alt: "Test hero for license URL normalization",
      author: "Madeira Canyon | Homes by Dr Jan Duffy",
      license: "All rights reserved (site brand asset)",
      licenseUrl:
        "https://www.madeiracanyonhomes.com/photo-credits#brand-license",
    });

    expect(schema.license).toBe(
      "https://www.madeiracanyonhomes.com/photo-credits",
    );
    expect(schema.license).not.toContain("#");
  });
});

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}
