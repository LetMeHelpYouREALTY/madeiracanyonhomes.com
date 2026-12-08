/**
 * Test: Claude API Rate Limiting Middleware
 * Critical path: AI API cost control and rate limiting
 */

import { describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { claudeRateLimit, rateLimitStore } from "./claude-rate-limit";

function makeRequest(ip = "203.0.113.10") {
  return new NextRequest("http://localhost/api/claude", {
    headers: {
      "x-forwarded-for": ip,
    },
  });
}

describe("Claude Rate Limiting", () => {
  beforeEach(() => {
    // Clear store by exhausting cleanup of old entries via unique IPs only —
    // RateLimitStore has no public reset, so use unique client IDs per test.
  });

  it("allows requests within rate limit", async () => {
    const request = makeRequest("client-allow-1");
    const result = await claudeRateLimit(request, {
      requestsPerMinute: 5,
      enabled: true,
    });

    expect(result).toBeNull();
  });

  it("blocks requests exceeding rate limit", async () => {
    const ip = `client-block-${Date.now()}`;
    const config = { requestsPerMinute: 3, enabled: true };

    for (let i = 0; i < 3; i++) {
      const allowed = await claudeRateLimit(makeRequest(ip), config);
      expect(allowed).toBeNull();
    }

    const blocked = await claudeRateLimit(makeRequest(ip), config);
    expect(blocked).not.toBeNull();
    expect(blocked?.status).toBe(429);

    const body = await blocked!.json();
    expect(body.error).toBe("Rate limit exceeded");
    expect(body.retryAfter).toBeGreaterThan(0);
  });

  it("skips limiting when disabled", async () => {
    const ip = `client-disabled-${Date.now()}`;
    for (let i = 0; i < 20; i++) {
      const result = await claudeRateLimit(makeRequest(ip), {
        requestsPerMinute: 1,
        enabled: false,
      });
      expect(result).toBeNull();
    }
  });

  it("tracks usage via rateLimitStore", async () => {
    const ip = `client-usage-${Date.now()}`;
    await claudeRateLimit(makeRequest(ip), { requestsPerMinute: 10 });
    const usage = rateLimitStore.getUsage(ip);
    expect(usage.requestsLastMinute).toBeGreaterThanOrEqual(1);
  });

  it("uses x-real-ip when x-forwarded-for is missing", async () => {
    const request = new NextRequest("http://localhost/api/claude", {
      headers: { "x-real-ip": "198.51.100.20" },
    });
    const result = await claudeRateLimit(request, { requestsPerMinute: 5 });
    expect(result).toBeNull();
  });
});
