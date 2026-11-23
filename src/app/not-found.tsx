import { ArrowLink } from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80svh] flex-col justify-end pb-20 pt-[calc(var(--nav-h)+4rem)]">
      <p className="meta text-muted">Error 404</p>
      <h1 className="mt-6 text-[clamp(3.25rem,10vw,10rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em]">
        Nothing <span className="text-outline">here.</span>
      </h1>
      <p className="mt-8 max-w-[40ch] text-lg text-muted">This page doesn&apos;t exist, or it moved. Let&apos;s get you back.</p>
      <div className="mt-10">
        <ArrowLink href="/" direction="e">
          Back home
        </ArrowLink>
      </div>
    </section>
  );
}
