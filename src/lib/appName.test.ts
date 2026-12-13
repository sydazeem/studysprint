import { describe, expect, it } from "vitest";
import { APP_NAME } from "@/lib/appName";

describe("APP_NAME", () => {
  it("is StudySprint", () => {
    expect(APP_NAME).toBe("StudySprint");
  });
});
