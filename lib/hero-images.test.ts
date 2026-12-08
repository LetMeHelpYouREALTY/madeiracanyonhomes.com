import { describe, expect, it } from "vitest";
import { generateImageObjectSchema, getHero } from "./hero-images";

describe("generateImageObjectSchema", () => {
  it("emits a URL for brand-image license (Google Image metadata)", () => {
    const schema = generateImageObjectSchema(getHero("madeiraCanyon"));

    expect(schema.license).toMatch(/^https:\/\//);
    expect(schema.license).toContain("/photo-credits#brand-license");
    expect(schema.acquireLicensePage).toContain("/photo-credits#brand-license");
    expect(schema.license).not.toMatch(/All rights reserved/i);
  });

  it("keeps Creative Commons license URLs for Wikimedia heroes", () => {
    const schema = generateImageObjectSchema(getHero("clubMadeira"));

    expect(schema.license).toMatch(/^https:\/\/creativecommons\.org\//);
    expect(isHttpUrl(schema.acquireLicensePage as string)).toBe(true);
  });
});

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}
