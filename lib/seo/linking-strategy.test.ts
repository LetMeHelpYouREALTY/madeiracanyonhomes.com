import { describe, expect, it } from "vitest";
import {
  generateLinkableAssetsItemListSchema,
  relatedLinksForPath,
  citationNap,
  preferredBacklinkTargets,
} from "./linking-strategy";

describe("relatedLinksForPath", () => {
  it("funnels non-Madeira neighborhoods back to Madeira hubs", () => {
    const links = relatedLinksForPath("/neighborhoods/summerlin");
    expect(links[0]?.href).toBe("/neighborhoods/madeira-canyon");
    expect(links.some((l) => l.href === "/listings")).toBe(true);
    expect(
      links.every((l) => !l.anchor.match(/good schools|safe neighborhood/i)),
    ).toBe(true);
  });

  it("keeps guide pages pointed at Madeira money pages", () => {
    const links = relatedLinksForPath("/guides");
    expect(links.map((l) => l.href)).toContain("/neighborhoods/madeira-canyon");
    expect(links.map((l) => l.href)).toContain("/listings");
  });
});

describe("citation kit", () => {
  it("uses GBP-matching NAP and www website", () => {
    expect(citationNap.streetAddress).toBe("Suite A, 2721 Bonaparte Ln");
    expect(citationNap.telephoneDisplay).toBe("(702) 500-1955");
    expect(citationNap.website).toBe("https://www.madeiracanyonhomes.com");
  });

  it("emits ItemList schema for preferred backlink targets", () => {
    const schema = generateLinkableAssetsItemListSchema();
    expect(schema["@type"]).toBe("ItemList");
    expect(schema.numberOfItems).toBe(preferredBacklinkTargets.length);
    expect(schema.itemListElement[0].url).toMatch(
      /^https:\/\/www\.madeiracanyonhomes\.com/,
    );
  });
});
