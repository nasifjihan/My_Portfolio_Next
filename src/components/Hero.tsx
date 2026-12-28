"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { FaDownload } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import { NeoLink } from "@/components/ui/NeoButton";
import Section from "@/components/ui/Section";
import { heroCopy } from "@/content/site";
import type { SiteView } from "@/lib/payload";
import { resolveSocialIcon } from "@/lib/social-icons";

const TYPE_SPEED = 70;
const DELETE_SPEED = 50;
const HOLD_MS = 1200;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/**
 * Minimal typewriter — replaces the `react-simple-typewriter` dependency.
 * Every state update happens inside a timeout callback so the effect only
 * ever schedules work (no cascading renders).
 */
function useTypewriter(words: readonly string[], enabled: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const word = words[wordIndex % words.length];
    const isHolding = !isDeleting && text === word;
    const isReset = isDeleting && text === "";

    const timer = window.setTimeout(
      () => {
        if (isHolding) {
          setIsDeleting(true);
        } else if (isReset) {
          setIsDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
        } else {
          setText(isDeleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
        }
      },
      isHolding ? HOLD_MS : isDeleting ? DELETE_SPEED : TYPE_SPEED,
    );

    return () => window.clearTimeout(timer);
  }, [enabled, isDeleting, text, wordIndex, words]);

  return enabled ? text : "";
}

const label = "mt-[25px] mb-5 text-[15px] font-normal tracking-[2px] text-[#43474b]";

export default function Hero({ site }: { site: SiteView }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const words = useMemo(
    () => (site.heroTaglines.length > 0 ? site.heroTaglines : [site.tagline || site.role]),
    [site.heroTaglines, site.tagline, site.role],
  );
  const animated = useTypewriter(words, !prefersReducedMotion);
  const tagline = prefersReducedMotion ? (words[0] ?? "") : animated;

  return (
    <Section id="home" className="mt-0">
      <Container className="grid items-center gap-y-10 min-[900px]:grid-cols-[minmax(0,1fr)_min(37%,430px)] min-[900px]:gap-x-[4%] min-[900px]:pt-10">
        <div>
          <p className="mb-2 text-base tracking-[2px] uppercase">{site.heroEyebrow}</p>

          <h1 className="text-[min(8.4vw,clamp(2rem,4.4vw,4.25rem))] leading-[1.08] font-bold">
            {heroCopy.greeting} <span className="text-brand">{site.name}</span>{" "}
            <span
              className="inline-block align-middle text-[clamp(1.5rem,3vw,2.75rem)]"
              aria-hidden
            >
              🖐️
            </span>
          </h1>

          <h2 className="mt-2 min-h-[1.35em] text-[clamp(1.5rem,3.7vw,3rem)] leading-[1.15] font-bold text-brand">
            a{" "}
            <span className="text-black" aria-hidden>
              {tagline}
              {!prefersReducedMotion && <span className="animate-caret">|</span>}
            </span>
            <span className="sr-only">{words.join(" ")}</span>
          </h2>

          <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.75] text-ink-muted">
            {site.heroIntro}
          </p>

          <div className="mt-3 flex flex-wrap items-start gap-x-10 gap-y-6">
            <div>
              <p className={label}>{heroCopy.resumeLabel}</p>
              <NeoLink
                href={site.resumeUrl}
                download
                aria-label="Download resume as PDF"
                className="text-brand"
              >
                <FaDownload aria-hidden />
                Resume
              </NeoLink>
            </div>

            <div>
              <p className={label}>{heroCopy.socialLabel}</p>
              <div className="flex gap-5">
                {site.socials.map((social) => {
                  const { icon: Icon } = resolveSocialIcon(social.label);
                  const isMail = social.href.startsWith("mailto:");
                  return (
                    <NeoLink
                      key={social.label}
                      shape="circle"
                      href={social.href}
                      target={isMail ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={`${site.name} on ${social.label}`}
                      className="text-brand"
                    >
                      <Icon aria-hidden />
                    </NeoLink>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="relative order-first mx-auto w-full max-w-100 min-[900px]:order-0 min-[900px]:mx-0 min-[900px]:justify-self-end landscape:max-[900px]:max-w-[50svh]">
          <div className="mt-4 aspect-square w-full min-[900px]:mt-0">
            <div className="relative size-full animate-blob overflow-hidden shadow-neu after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_7px_rgba(255,255,255,0.42)]">
              <Image
                src="/image/nasif-hero.jpeg"
                alt={`${site.name}, ${site.role}`}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
