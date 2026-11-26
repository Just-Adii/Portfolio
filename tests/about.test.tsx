import { existsSync, readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Afterimage } from "@/components/about/fullstop/Afterimage";
import { COUNT, dotAt } from "@/components/about/fullstop/field";
import { WhereIAm } from "@/components/about/fullstop/WhereIAm";
import { about } from "@/data/about";
import { homeDesktop, homeMobile } from "@/data/homeStructure";
import { currentlyExploring, skillGroups } from "@/data/skills";

vi.mock("next/font/google", () => ({ Instrument_Serif: () => ({ className: "serif" }) }));
vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} /> }));

afterEach(cleanup);

describe("about content", () => {
  it("only points at images that exist", () => {
    const { versions, surface } = about;
    const files = [
      ...[versions.first, versions.second].flatMap((v) => [v.desktop.src, v.mobile.src]),
      ...[surface.desktop, surface.mobile].flatMap((s) => [s.src, s.negative]),
    ];
    for (const file of files) expect(existsSync(`public${file}`), file).toBe(true);
  });

  it("keeps every full stop and lens inside its image", () => {
    const { versions, surface } = about;
    const points = [
      versions.first.desktop.stop,
      versions.first.mobile.stop,
      versions.second.desktop.stop,
      versions.second.mobile.stop,
      ...surface.regions.flatMap((r) => [r.desktop.at, r.mobile.at]),
    ];
    for (const value of points.flat()) {
      expect(value).toBeGreaterThan(0);
      expect(value).toBeLessThan(1);
    }
  });

  it("describes the homepage's dot grid as it is in the source", () => {
    expect(readFileSync("src/components/home/Hero.tsx", "utf8")).toContain('backgroundSize: "13px 13px"');
    expect(about.surface.regions.find((r) => r.id === "dots")!.text).toContain("13-pixel");
    expect(homeDesktop.boxes.length).toBeGreaterThan(10);
    expect(homeMobile.boxes.length).toBeGreaterThan(10);
  });

  it("takes every interest from skills.ts", () => {
    const titles = currentlyExploring.map((i) => i.title as string);
    for (const interest of about.now.interests) expect(titles).toContain(interest.source);
  });
});

describe("the dot field", () => {
  it("gives every dot a finite place in every shape", () => {
    for (const { shape } of about.field.states) {
      for (const pointer of [null, { x: 0.4, y: -0.2 }]) {
        for (let i = 0; i < COUNT; i++) {
          const d = dotAt(shape, i, { time: 3.7, pointer });
          expect(Object.values(d).every(Number.isFinite)).toBe(true);
          expect(d.r).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("WhereIAm", () => {
  it("opens and closes one full stop at a time", () => {
    render(<WhereIAm />);
    const stop = screen.getByRole("button", { name: "More about my studies" });
    expect(stop.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(stop);
    expect(stop.getAttribute("aria-expanded")).toBe("true");
    expect(document.getElementById(stop.getAttribute("aria-controls")!)!.dataset.open).toBe("true");
    fireEvent.click(stop);
    expect(stop.getAttribute("aria-expanded")).toBe("false");
  });

  it("always has the full skills list in the page, and opens everything at once", () => {
    render(<WhereIAm />);
    for (const item of skillGroups.flatMap((g) => g.items)) expect(screen.getByText(item)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: about.now.openAll }));
    for (const stop of screen.getAllByRole("button", { name: /^More about/ })) {
      expect(stop.getAttribute("aria-expanded")).toBe("true");
    }
  });
});

describe("Afterimage", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "performance"] });
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("removes the picture after the countdown, and can be stopped", () => {
    render(<Afterimage />);
    fireEvent.click(screen.getByRole("button", { name: about.afterimage.start }));
    fireEvent.click(screen.getByRole("button", { name: about.afterimage.stop }));
    expect(screen.getByRole("heading").textContent).toBe(about.afterimage.heading);

    fireEvent.click(screen.getByRole("button", { name: about.afterimage.start }));
    act(() => {
      vi.advanceTimersByTime(about.afterimage.seconds * 1000 + 400);
    });
    expect(screen.getByRole("heading").textContent).toBe(about.afterimage.doneHeading);
    expect(screen.getByRole("button", { name: about.afterimage.again })).toBeTruthy();
  });
});
