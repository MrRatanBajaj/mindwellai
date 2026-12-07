import { describe, expect, test } from "bun:test";
import {
  isActivePaidSubscription,
  isSupportedPushEndpoint,
  isValidGuestSessionToken,
} from "../supabase/functions/_shared/security-rules.ts";
import { b2bOrderAmountPaise, planAmountPaise } from "../supabase/functions/_shared/pricing.ts";

describe("server-side access and payment helpers", () => {
  test("only active, unexpired paid plans qualify", () => {
    const now = new Date("2026-12-07T00:00:00.000Z");
    expect(isActivePaidSubscription({ plan_id: "starter_weekly", status: "active", current_period_end: "2026-12-08T00:00:00.000Z" }, now)).toBe(true);
    expect(isActivePaidSubscription({ plan_id: "free", status: "active", current_period_end: "2026-12-08T00:00:00.000Z" }, now)).toBe(false);
    expect(isActivePaidSubscription({ plan_id: "premium", status: "active", current_period_end: "2026-12-06T00:00:00.000Z" }, now)).toBe(false);
    expect(isActivePaidSubscription({ plan_id: "premium", status: "cancelled", current_period_end: "2026-12-08T00:00:00.000Z" }, now)).toBe(false);
  });

  test("checkout amounts come from server-owned plan prices", () => {
    expect(planAmountPaise("starter_weekly")).toBe(9900);
    expect(planAmountPaise("premium")).toBe(49900);
    expect(planAmountPaise("user_chosen_price")).toBeNull();
  });

  test("business orders use the listed seat tier and bounded seat count", () => {
    expect(b2bOrderAmountPaise("corporate", 10)).toBe(149000);
    expect(b2bOrderAmountPaise("college", 10)).toBe(49000);
    expect(b2bOrderAmountPaise("coaching", 10)).toBe(79000);
    expect(b2bOrderAmountPaise("corporate", 9)).toBeNull();
    expect(b2bOrderAmountPaise("corporate", 2001)).toBeNull();
  });

  test("guest chat updates require the browser's random session token shape", () => {
    expect(isValidGuestSessionToken("cs_v_550e8400-e29b-41d4-a716-446655440000_m4abc1234")).toBe(true);
    expect(isValidGuestSessionToken("guessable-session")).toBe(false);
  });

  test("push delivery accepts only known HTTPS push hosts", () => {
    expect(isSupportedPushEndpoint("https://fcm.googleapis.com/fcm/send/example")).toBe(true);
    expect(isSupportedPushEndpoint("http://fcm.googleapis.com/fcm/send/example")).toBe(false);
    expect(isSupportedPushEndpoint("https://127.0.0.1/admin")).toBe(false);
  });
});