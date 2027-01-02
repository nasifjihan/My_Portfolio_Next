"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import { neoSurface } from "@/components/ui/NeoCard";
import { NeoButton } from "@/components/ui/NeoButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { ReferenceView } from "@/lib/payload";

/** Must stay in sync with the `sm:` / `lg:` widths on each slide below. */
function useSlidesPerView(): number {
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 640px)");
    const update = () => setPerView(desktop.matches ? 3 : tablet.matches ? 2 : 1);

    update();
    desktop.addEventListener("change", update);
    tablet.addEventListener("change", update);

    return () => {
      desktop.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);

  return perView;
}

/** Click-driven carousel — three slides on desktop, two on tablet, one on phones. */
export default function ReferenceCarousel({ references }: { references: ReferenceView[] }) {
  const perView = useSlidesPerView();
  const [slide, setSlide] = useState(0);

  const lastSlide = Math.max(0, references.length - perView);
  const current = Math.min(slide, lastSlide);

  if (references.length === 0) return null;

  const move = (next: number) => setSlide(Math.min(Math.max(next, 0), lastSlide));

  return (
    <Section id="references">
      <Container>
        <SectionHeading eyebrow="What people say" title="References" centered />

        <div className="-mx-3 overflow-hidden py-3">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
          >
            {references.map((reference) => (
              <div key={reference.id} className="flex w-full shrink-0 px-3 sm:w-1/2 lg:w-1/3">
                <figure className={cn(neoSurface, "flex w-full flex-col gap-6 p-6")}>
                  <blockquote className="text-sm leading-6">{reference.desc}</blockquote>
                  <figcaption className="mt-auto flex items-center gap-4">
                    {reference.image && (
                      <Image
                        src={reference.image}
                        alt=""
                        width={64}
                        height={64}
                        className="size-16 shrink-0 rounded-full object-cover object-top"
                      />
                    )}
                    <div className="text-[13px] leading-5 text-ink-muted">
                      <p className="text-base font-semibold text-ink">{reference.name}</p>
                      <p>{reference.designation}</p>
                      <p>{reference.company}</p>
                      <p>{reference.address}</p>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        {lastSlide > 0 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <NeoButton
              shape="circle"
              onClick={() => move(current - 1)}
              disabled={current === 0}
              aria-label="Previous references"
              className="disabled:pointer-events-none disabled:opacity-40"
            >
              <FaChevronLeft aria-hidden />
            </NeoButton>

            {/* Each button is larger than its dot, so it is easy to tap. */}
            <div className="flex items-center">
              {Array.from({ length: lastSlide + 1 }, (_, page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => move(page)}
                  aria-label={`Go to reference ${page + 1}`}
                  aria-current={page === current ? "true" : undefined}
                  className="group grid h-11 w-6 cursor-pointer place-items-center"
                >
                  <span
                    className={cn(
                      "size-2.5 rounded-full bg-line transition-colors group-hover:bg-brand/60",
                      page === current && "bg-brand",
                    )}
                  />
                </button>
              ))}
            </div>

            <NeoButton
              shape="circle"
              onClick={() => move(current + 1)}
              disabled={current === lastSlide}
              aria-label="Next references"
              className="disabled:pointer-events-none disabled:opacity-40"
            >
              <FaChevronRight aria-hidden />
            </NeoButton>
          </div>
        )}
      </Container>
    </Section>
  );
}
