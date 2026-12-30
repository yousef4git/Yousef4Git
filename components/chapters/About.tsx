"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { useContent } from "@/components/LocaleProvider";
import ChapterHead from "@/components/ChapterHead";

// A quiet text chapter between the hero and the work: who Yousef is, what he
// built, what he wants next. The first paragraph leads in the display face;
// the others are plain body copy. No cards, no icons, no new colours. The
// copy column starts where the work rows' copy starts, and the grid is
// logical, so it mirrors in Arabic without a second rule.
export default function About() {
  const container = useRef<HTMLElement>(null);
  const { about } = useContent();
  const [lead, ...rest] = about.paragraphs;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-about-line]", {
          autoAlpha: 0,
          y: 24,
          stagger: 0.15,
          duration: 0.8,
          ease: EASE.cinematic,
          scrollTrigger: { trigger: "[data-about-copy]", start: "top 82%" },
        });
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} id="about" data-chapter="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <ChapterHead title={about.title} />
        <div className="mt-12 grid grid-cols-1 px-6 md:grid-cols-12 md:gap-x-8">
          <div data-about-copy className="space-y-6 md:col-span-8 md:col-start-5">
            <p
              data-about-line
              className="font-display text-2xl leading-snug text-bone [text-wrap:pretty] md:text-3xl"
            >
              {lead}
            </p>
            {rest.map((p) => (
              <p key={p} data-about-line className="max-w-prose text-[17px] leading-relaxed text-stone">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
