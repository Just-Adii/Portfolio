import { describe, expect, it } from "vitest";
import { siteConfig } from "@/data/site";
import { getContactHref, getSocialLinks, pad } from "@/lib/utils";

describe("social links", () => {
  it("never produces a fake link for an empty value", () => {
    for (const link of getSocialLinks()) {
      const configured = siteConfig.socials[link.key].trim() !== "";
      expect(link.href !== null).toBe(configured);
    }
  });

  it("only lists GitHub once it is configured", () => {
    const hasGithub = getSocialLinks().some((l) => l.key === "github");
    expect(hasGithub).toBe(siteConfig.socials.github.trim() !== "");
  });

  it("falls back to the contact page when nothing is configured", () => {
    const anyDirect = ["email", "linkedin", "instagram"].some(
      (k) => siteConfig.socials[k as keyof typeof siteConfig.socials].trim() !== "",
    );
    if (!anyDirect) expect(getContactHref()).toBe("/contact");
    else expect(getContactHref()).not.toBe("/contact");
  });
});

describe("pad", () => {
  it("zero-pads indexes", () => {
    expect(pad(1)).toBe("01");
    expect(pad(2, 3)).toBe("002");
  });
});
