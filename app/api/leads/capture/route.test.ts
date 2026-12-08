/**
 * Test: /api/leads/capture Route Handler
 * Critical path: Lead generation API endpoint
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const findPerson = vi.fn();
const upsertPerson = vi.fn();
const addTag = vi.fn();
const createEvent = vi.fn();

vi.mock("@/lib/fub/client", () => ({
  FollowUpBossClient: vi.fn(function FollowUpBossClient() {
    return {
      findPerson,
      upsertPerson,
      addTag,
      createEvent,
    };
  }),
}));

vi.mock("@/lib/rate-limit", () => ({
  leadFormLimiter: {},
  getClientId: vi.fn(() => "test-client"),
  checkRateLimit: vi.fn(async () => ({
    success: true,
    limit: 5,
    remaining: 4,
    reset: Date.now() + 3600000,
  })),
  getRateLimitHeaders: vi.fn(() => ({})),
}));

import { POST } from "./route";
import { checkRateLimit } from "@/lib/rate-limit";

function makeRequest(body: Record<string, unknown>) {
  return new NextRequest("http://localhost:3000/api/leads/capture", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/leads/capture", () => {
  beforeEach(() => {
    findPerson.mockReset();
    upsertPerson.mockReset();
    addTag.mockReset();
    createEvent.mockReset();
    findPerson.mockResolvedValue(null);
    upsertPerson.mockResolvedValue({ id: 123 });
    addTag.mockResolvedValue(undefined);
    createEvent.mockResolvedValue({ id: "evt-1" });
    (checkRateLimit as ReturnType<typeof vi.fn>).mockResolvedValue({
      success: true,
      limit: 5,
      remaining: 4,
      reset: Date.now() + 3600000,
    });
    delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    delete process.env.TURNSTILE_SECRET_KEY;
  });

  it("creates lead with valid data", async () => {
    const response = await POST(
      makeRequest({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "7025551234",
        message: "Interested in buying",
        source: "website-form",
        stage: "New Lead",
        tags: ["website"],
      }),
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.personId).toBe(123);
    expect(upsertPerson).toHaveBeenCalled();
    expect(createEvent).toHaveBeenCalled();
  });

  it("returns 400 for missing name", async () => {
    const response = await POST(
      makeRequest({
        email: "john@example.com",
        phone: "7025551234",
      }),
    );
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("Name");
  });

  it("returns 400 when email and phone are missing", async () => {
    const response = await POST(
      makeRequest({
        firstName: "John",
        lastName: "Doe",
      }),
    );
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain("Email or phone");
  });

  it("handles FUB API errors gracefully", async () => {
    upsertPerson.mockRejectedValueOnce(new Error("FUB API unavailable"));

    const response = await POST(
      makeRequest({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
      }),
    );
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBeDefined();
  });

  it("returns 429 when rate limited", async () => {
    (checkRateLimit as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      success: false,
      limit: 5,
      remaining: 0,
      reset: Date.now() + 600000,
    });

    const response = await POST(
      makeRequest({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
      }),
    );

    expect(response.status).toBe(429);
  });

  it("upserts person and applies tags", async () => {
    const response = await POST(
      makeRequest({
        firstName: "Jane",
        lastName: "Smith",
        email: "jane@example.com",
        source: "hero-section",
        stage: "Hot Lead",
        tags: ["website", "hero-cta"],
      }),
    );

    expect(response.status).toBe(200);
    expect(upsertPerson).toHaveBeenCalledWith(
      expect.objectContaining({
        source: expect.any(String),
        stage: "Hot Lead",
      }),
    );
    expect(addTag).toHaveBeenCalled();
  });

  it("stores property search criteria on the person", async () => {
    await POST(
      makeRequest({
        firstName: "Buyer",
        lastName: "Jones",
        email: "buyer@example.com",
        priceMin: 400000,
        priceMax: 600000,
        bedrooms: 3,
        bathrooms: 2.5,
        timeline: "1-3 months",
        preApproved: true,
      }),
    );

    expect(upsertPerson).toHaveBeenCalledWith(
      expect.objectContaining({
        customFields: expect.objectContaining({
          priceMin: 400000,
          priceMax: 600000,
          bedrooms: 3,
          bathrooms: 2.5,
          timeline: "1-3 months",
          preApproved: true,
        }),
      }),
    );
  });
});
