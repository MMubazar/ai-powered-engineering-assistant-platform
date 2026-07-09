import { describe, it, expect } from "vitest";
import { cn, formatNumber, scoreColor, severityStyles } from "./utils";

describe("cn", () => {
  it("merges classes and drops falsy values", () => {
    expect(cn("a", false && "b", "c")).toBe("a c");
  });
  it("lets later Tailwind classes win conflicts", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});

describe("formatNumber", () => {
  it("abbreviates thousands and millions", () => {
    expect(formatNumber(500)).toBe("500");
    expect(formatNumber(1500)).toBe("1.5k");
    expect(formatNumber(2_400_000)).toBe("2.4M");
  });
});

describe("scoreColor", () => {
  it("maps score ranges to the right colour band", () => {
    expect(scoreColor(92)).toContain("emerald");
    expect(scoreColor(75)).toContain("amber");
    expect(scoreColor(30)).toContain("red");
  });
});

describe("severityStyles", () => {
  it("returns distinct styling per severity", () => {
    expect(severityStyles("critical")).toContain("red");
    expect(severityStyles("low")).toContain("sky");
  });
});
