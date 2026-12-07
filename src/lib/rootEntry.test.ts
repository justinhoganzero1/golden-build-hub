import { describe, expect, it } from "vitest";
import { rootEntry } from "./rootEntry";

describe("public website entry", () => {
  it("opens the store listing for signed-out browsers", () => {
    expect(rootEntry(false, false, false)).toBe("store");
  });
  it("keeps signed-in browsers on the store listing after /index redirects", () => {
    expect(rootEntry(false, false, true)).toBe("store");
  });
  it("does not hold the browser listing behind session loading", () => {
    expect(rootEntry(false, true, false)).toBe("store");
  });
  it("waits for auth in the installed app", () => {
    expect(rootEntry(true, true, false)).toBe("loading");
  });
  it("opens Oracle for a signed-in installed app", () => {
    expect(rootEntry(true, false, true)).toBe("oracle");
  });
  it("opens the welcome page for a signed-out installed app", () => {
    expect(rootEntry(true, false, false)).toBe("welcome");
  });
});