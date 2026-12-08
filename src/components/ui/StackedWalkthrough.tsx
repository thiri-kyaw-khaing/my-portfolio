"use client";

import Image from "next/image";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import type { CaseStudyScreen } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

type StackedWalkthroughProps = {
  screens: CaseStudyScreen[];
};

function NumberBadge({ n }: { n: number }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-orange-400 text-xs font-bold text-white shadow">
      {n}
    </span>
  );
}

/** A full-width desktop page in a browser frame: shows the first screen, expands to the whole page. */
function PageItem({ screen, index }: { screen: CaseStudyScreen; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const width = screen.width ?? 1440;
  const height = screen.height ?? 900;
  // Screens that are about one viewport tall show in full; only long pages get the expand toggle.
  const collapsible = height / width > 1.3;

  const toggle = () => {
    const next = !open;
    setOpen(next);
    // Collapsing a very tall page would leave the reader far below it, so bring the frame back into view.
    if (!next) ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={ref} className="scroll-mt-28">
      <div className="mb-4 flex items-center gap-3">
        <NumberBadge n={index + 1} />
        <h3 className="font-heading text-lg font-bold">{screen.label}</h3>
      </div>

      <div className="glow-hover overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-xl shadow-primary-500/10 dark:border-primary-500/15">
        <div className="flex items-center gap-1.5 border-b border-black/5 bg-neutral-100 px-4 py-2.5 dark:border-white/10 dark:bg-neutral-900">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
        </div>
        <div
          className={`relative overflow-hidden ${collapsible && !open ? "aspect-[1440/900]" : ""}`}
        >
          <Image
            src={screen.image}
            alt={screen.alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 64rem, 100vw"
            className="h-auto w-full"
          />
          {collapsible && !open && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent"
            />
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {collapsible && (
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary-500 to-orange-400 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-primary-500/25 transition-all hover:shadow-lg hover:shadow-primary-500/40 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
          >
            <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} />
            {open ? "Collapse page" : "View full page"}
          </button>
        )}
        <a
          href={screen.image}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-primary-300 px-5 py-2 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-50 dark:border-primary-500/30 dark:text-primary-300 dark:hover:bg-primary-500/10"
        >
          <ExternalLink size={15} /> Open full-size image
        </a>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        {screen.caption}
      </p>
    </div>
  );
}

/** A pop-up screen at its natural size, with its caption beside it. */
function PopupItem({ screen, index }: { screen: CaseStudyScreen; index: number }) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,26rem)_1fr]">
      <div className="glow-hover overflow-hidden rounded-3xl border border-primary-100 bg-[#fdf3ec] shadow-xl shadow-primary-500/10 dark:border-primary-500/15">
        <Image
          src={screen.image}
          alt={screen.alt}
          width={screen.width ?? 600}
          height={screen.height ?? 1000}
          sizes="(min-width: 768px) 26rem, 100vw"
          className="h-auto w-full"
        />
      </div>
      <div>
        <div className="mb-4 flex items-center gap-3">
          <NumberBadge n={index + 1} />
          <h3 className="font-heading text-lg font-bold">{screen.label}</h3>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          {screen.caption}
        </p>
      </div>
    </div>
  );
}

/** One screen per row, large enough to read: desktop pages in browser frames, pop-ups at natural size. */
export default function StackedWalkthrough({ screens }: StackedWalkthroughProps) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-20">
      {screens.map((screen, i) => (
        <Reveal key={screen.image}>
          {screen.kind === "popup" ? (
            <PopupItem screen={screen} index={i} />
          ) : (
            <PageItem screen={screen} index={i} />
          )}
        </Reveal>
      ))}
    </div>
  );
}
