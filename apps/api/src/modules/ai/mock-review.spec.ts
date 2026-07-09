import { describe, it, expect } from "vitest";
import { buildMockReview } from "./mock-review";

describe("buildMockReview", () => {
  it("flags SQL injection from string concatenation as critical", () => {
    const src = `const q = "SELECT * FROM users WHERE id = " + id;`;
    const review = buildMockReview(src, "typescript");
    const sqli = review.findings.find((f) => f.title.includes("SQL injection"));
    expect(sqli).toBeDefined();
    expect(sqli?.severity).toBe("critical");
    expect(sqli?.category).toBe("security");
  });

  it("reports clean input with a high score and no critical findings", () => {
    const review = buildMockReview(`export const add = (a: number, b: number): number => a + b;`, "typescript");
    expect(review.findings.every((f) => f.severity !== "critical")).toBe(true);
    expect(review.score).toBeGreaterThanOrEqual(90);
  });

  it("lowers the score as severity increases", () => {
    const clean = buildMockReview(`const ok = 1;`, "typescript").score;
    const risky = buildMockReview(`var x = eval("2+2"); console.log(x == "4");`, "typescript").score;
    expect(risky).toBeLessThan(clean);
  });

  it("computes correct 1-based line numbers", () => {
    const src = `line one\nvar two = 2;`;
    const finding = buildMockReview(src, "javascript").findings.find((f) => f.title === "Use of var");
    expect(finding?.line).toBe(2);
  });

  it("always returns at least one actionable finding", () => {
    expect(buildMockReview("", "typescript").findings.length).toBeGreaterThan(0);
  });
});
