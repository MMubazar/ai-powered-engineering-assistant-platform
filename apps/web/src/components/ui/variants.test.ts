import { describe, it, expect } from "vitest";
import { badgeVariants } from "./badge";
import { buttonVariants } from "./button";

describe("badgeVariants", () => {
  it("defaults to the brand variant", () => {
    expect(badgeVariants({})).toContain("brand");
  });
  it("maps semantic variants to the right colour", () => {
    expect(badgeVariants({ variant: "success" })).toContain("emerald");
    expect(badgeVariants({ variant: "danger" })).toContain("red");
    expect(badgeVariants({ variant: "warning" })).toContain("amber");
  });
});

describe("buttonVariants", () => {
  it("applies size modifiers", () => {
    expect(buttonVariants({ size: "lg" })).toContain("h-12");
    expect(buttonVariants({ size: "sm" })).toContain("h-8");
  });
  it("outline variant carries a border", () => {
    expect(buttonVariants({ variant: "outline" })).toContain("border");
  });
  it("default variant uses the brand gradient", () => {
    expect(buttonVariants({})).toContain("bg-brand-gradient");
  });
});
