"use client";

import { useId, useState, type ReactNode } from "react";
import { about } from "@/data/about";
import { journey } from "@/data/journey";
import { siteConfig } from "@/data/site";
import { currentlyExploring, skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";
import { LABEL } from "./type";

const { now } = about;

const withoutStop = (text: string) => text.replace(/\.$/, "");
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const interests = now.interests.flatMap(({ source, label }) => {
  const match = currentlyExploring.find((item) => item.title === source);
  return match ? [{ label, detail: withoutStop(match.detail) }] : [];
});

const KEYS = ["study", ...interests.map((i) => i.label), "tools"];

/**
 * Scene seven. The facts, written as one paragraph whose full stops open.
 * Where the visitor is told something, there is always a little more.
 */
export function WhereIAm() {
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const id = useId();
  const allOpen = open.size === KEYS.length;

  // Keys can contain spaces; ids can't.
  const controls = (key: string) => `${id}-${key.replace(/\W+/g, "-")}`;

  const toggle = (key: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  /** A phrase and its full stop. The stop never wraps away from the last word. */
  const withStop = (key: string, about: string, phrase: string) => {
    const cut = phrase.lastIndexOf(" ") + 1;
    return (
      <>
        {phrase.slice(0, cut)}
        <span className="whitespace-nowrap">
          {phrase.slice(cut)}
          <button
            type="button"
            className="fs-stop"
            aria-expanded={open.has(key)}
            aria-controls={controls(key)}
            aria-label={`More about ${about}`}
            onClick={() => toggle(key)}
          />
        </span>
      </>
    );
  };

  const more = (key: string, children: ReactNode) => (
    <span id={controls(key)} className="fs-more text-muted" data-open={open.has(key)}>
      {children}
    </span>
  );

  return (
    <section aria-labelledby="now-heading" data-tone="light" className="bg-[#fdfdfd]">
      <noscript>
        <style>{`.fs-more{display:revert!important}.fs-stop{display:none}`}</style>
      </noscript>
      <div className="container-page py-28 md:py-36 lg:py-48">
        <h2 id="now-heading" className="sr-only">
          {now.heading}
        </h2>
        <div className="text-[clamp(1.75rem,7vw,2.75rem)] font-medium leading-[1.22] tracking-[-0.035em] lg:text-[clamp(2.5rem,4.15vw,5rem)] lg:leading-[1.14]">
          <p>
            I&apos;m in my {siteConfig.year.toLowerCase()} of{" "}
            {withStop("study", "my studies", `${siteConfig.degree} at ${siteConfig.university}`)}
            {more("study", <> {withoutStop(journey[0].body)}. </>)} Right now I&apos;m exploring{" "}
            {interests.map((item, i) => (
              <span key={item.label}>
                {i === interests.length - 1 && "and "}
                {withStop(item.label, item.label, item.label)}
                {more(item.label, <> {lowerFirstUnlessName(item.detail)}{i === interests.length - 1 ? ". " : ", "}</>)}{" "}
              </span>
            ))}
            {withStop("tools", "the tools I use", now.toolbox)}
          </p>
          <div id={controls("tools")} className="fs-more" data-open={open.has("tools")}>
            <div className="mt-12 grid gap-10 text-[1.0625rem] leading-snug tracking-normal sm:grid-cols-3 sm:gap-x-8 lg:mt-16">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-medium">{group.title}</h3>
                  {group.note && <p className="mt-1 text-[0.9375rem] font-normal text-muted">{group.note}</p>}
                  <ul className="mt-4 font-normal">
                    {group.items.map((item) => (
                      <li key={item} className="border-t border-line py-2.5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={cn(LABEL, "mt-14 flex flex-wrap items-center gap-x-8 gap-y-2 text-muted lg:mt-20")}>
          <p>{now.hint}</p>
          <button
            type="button"
            onClick={() => setOpen(allOpen ? new Set() : new Set(KEYS))}
            className="link-underline min-h-11 cursor-pointer text-ink"
          >
            {allOpen ? now.closeAll : now.openAll}
          </button>
        </div>
      </div>
    </section>
  );
}

/** "Pacing, sound…" reads on mid-sentence as "pacing, sound…"; "React" keeps its capital. */
function lowerFirstUnlessName(text: string) {
  return /^(React|Next|Blender)/.test(text) ? text : lowerFirst(text);
}
