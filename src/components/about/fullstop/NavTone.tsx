"use client";

import { useEffect } from "react";

/**
 * Keeps the shared navigation legible over this page's dark scenes. Scenes
 * carry data-tone="dark" | "light"; whichever one is under the bar decides.
 * It only borrows the site's existing dark variables, sets nothing global,
 * and puts everything back when the visitor leaves.
 */
export function NavTone() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("body > header");
    if (!nav) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = 32;
      let dark = false;
      for (const scene of document.querySelectorAll<HTMLElement>("[data-tone]")) {
        const { top, bottom } = scene.getBoundingClientRect();
        if (top <= line && bottom > line) dark = scene.dataset.tone === "dark";
      }
      if (dark) {
        nav.setAttribute("data-theme", "dark");
        nav.style.color = "var(--ink)";
      } else {
        nav.removeAttribute("data-theme");
        nav.style.color = "";
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const scenes = new MutationObserver(queue);
    for (const scene of document.querySelectorAll("[data-tone]")) scenes.observe(scene, { attributeFilter: ["data-tone"] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      scenes.disconnect();
      nav.removeAttribute("data-theme");
      nav.style.color = "";
    };
  }, []);

  return null;
}
