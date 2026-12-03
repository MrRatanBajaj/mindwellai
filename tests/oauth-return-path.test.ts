import { describe, expect, it } from "bun:test";
import { oauthReturnPath } from "../src/lib/oauth-return-path";

describe("oauthReturnPath", () => {
  it("preserves a local path, query, and fragment", () => {
    expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=abc#confirm"))
      .toBe("/.lovable/oauth/consent?authorization_id=abc#confirm");
  });

  it("rejects network paths and backslash-based external redirects", () => {
    expect(oauthReturnPath("//outside.example/path")).toBe("/");
    expect(oauthReturnPath("/\\outside.example/path")).toBe("/");
  });

  it("rejects control characters and non-local values", () => {
    expect(oauthReturnPath("/auth\nhttps://outside.example")).toBe("/");
    expect(oauthReturnPath("https://outside.example")).toBe("/");
    expect(oauthReturnPath(undefined)).toBe("/");
  });
});