/**
 * Test: Follow Up Boss API Client
 * Critical path: CRM integration with rate limiting and caching
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { FollowUpBossClient } from "./client";

global.fetch = vi.fn();

function mockJsonResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: {
      get: (name: string) =>
        name.toLowerCase() === "retry-after" ? "1" : null,
    },
    json: async () => data,
  };
}

describe("FollowUpBossClient", () => {
  let client: FollowUpBossClient;

  beforeEach(() => {
    vi.clearAllMocks();
    client = new FollowUpBossClient({
      apiKey: "test-key",
      enableCaching: true,
      enableRateLimiting: false,
      retryAttempts: 2,
    });
  });

  it("upserts a person successfully", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockJsonResponse({
        id: 123,
        firstName: "John",
        lastName: "Doe",
        emails: [{ value: "john@example.com" }],
      }),
    );

    const result = await client.upsertPerson({
      firstName: "John",
      lastName: "Doe",
      emails: ["john@example.com"],
      phones: ["7025551234"],
    });

    expect(result.id).toBe(123);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining("/people"),
      expect.objectContaining({
        method: "PUT",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
  });

  it("retries on 429 rate limit", async () => {
    (global.fetch as ReturnType<typeof vi.fn>)
      .mockResolvedValueOnce(mockJsonResponse({ error: "rate limited" }, 429))
      .mockResolvedValueOnce(mockJsonResponse({ id: 456 }));

    const result = await client.upsertPerson({
      firstName: "Jane",
      emails: ["jane@example.com"],
    });

    expect(result.id).toBe(456);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it("caches GET person requests", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(
      mockJsonResponse({ id: 1, firstName: "Cached" }),
    );

    const first = await client.getPerson(1);
    const second = await client.getPerson(1);

    expect(first.id).toBe(1);
    expect(second.id).toBe(1);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it("finds a person by email", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockJsonResponse({
        people: [{ id: 99, emails: [{ value: "found@example.com" }] }],
      }),
    );

    const person = await client.findPerson({ email: "found@example.com" });
    expect(person?.id).toBe(99);
  });

  it("returns null when person is not found", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockJsonResponse({ people: [] }),
    );

    const person = await client.findPerson({ email: "missing@example.com" });
    expect(person).toBeNull();
  });

  it("creates an event", async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockJsonResponse({ id: "evt-1" }),
    );

    const event = await client.createEvent({
      source: "website",
      type: "Inbound Lead",
      message: "Hello",
      personId: 123,
    });

    expect(event.id).toBe("evt-1");
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining("/events"),
      expect.objectContaining({ method: "POST" }),
    );
  });
});
