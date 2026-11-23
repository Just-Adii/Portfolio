import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { works } from "@/data/works";

describe("content data", () => {
  it("has unique slugs", () => {
    expect(new Set(works.map((w) => w.slug)).size).toBe(works.length);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("placeholders carry no links or media pretending to be real", () => {
    for (const p of projects.filter((x) => x.status === "placeholder")) {
      expect(p.githubUrl ?? p.liveUrl).toBeUndefined();
    }
    for (const w of works.filter((x) => x.status === "placeholder")) {
      expect(w.thumbnail ?? w.video ?? w.externalUrl).toBeUndefined();
    }
  });
});
