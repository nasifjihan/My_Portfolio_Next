"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBars, FaDownload, FaXmark } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import { NeoButton, NeoLink } from "@/components/ui/NeoButton";
import { navLinks } from "@/content/site";
import { cn } from "@/lib/cn";
import type { SiteView } from "@/lib/payload";
import { resolveSocialIcon } from "@/lib/social-icons";

export default function Header({ site }: { site: SiteView }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-1000 h-18 bg-surface transition-shadow duration-300 md:h-20",
          isScrolled && "shadow-header",
        )}
      >
        <Container className="flex h-full items-center justify-between">
          <Link
            className="block w-12 shrink-0 cursor-pointer"
            href="/"
            aria-label={`${site.name} — home`}
          >
            <Image
              src="/image/nasif-profile.jpg"
              alt=""
              width={50}
              height={50}
              priority
              className="h-auto w-full rounded-full"
            />
          </Link>

          <div className="flex items-center">
            <nav aria-label="Primary">
              <ul className="hidden items-center uppercase md:flex">
                {navLinks.map((link) => {
                  // Project pages keep "projects" highlighted.
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(`${link.href}/`));
                  return (
                    <li key={link.href} className="ml-7.5">
                      <Link
                        href={link.href}
                        data-active={isActive}
                        aria-current={isActive ? "true" : undefined}
                        className="duration-350ms block py-3 text-[13px] font-medium tracking-[1px] transition-colors hover:text-brand data-[active=true]:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="ml-7.5">
                  <NeoLink
                    className="h-fit px-5 py-3 text-[13px] text-brand hover:translate-y-0"
                    href={site.resumeUrl}
                    download
                    aria-label="Download resume as PDF"
                  >
                    <FaDownload aria-hidden />
                    Resume
                  </NeoLink>
                </li>
              </ul>
            </nav>

            <Dialog.Root open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <Dialog.Trigger
                className="-mr-3 block cursor-pointer p-3 text-2xl leading-none text-brand md:hidden"
                aria-label="Open menu"
              >
                <FaBars aria-hidden />
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-1100 bg-black/25" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="fixed inset-y-0 left-0 z-1200 w-[min(50%,320px)] overflow-y-auto bg-white py-7.5 shadow-2xl"
                >
                  <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
                  <Dialog.Close asChild>
                    <NeoButton
                      shape="circleLg"
                      className="mx-auto flex text-brand hover:translate-y-0"
                      aria-label="Close menu"
                    >
                      <FaXmark aria-hidden />
                    </NeoButton>
                  </Dialog.Close>

                  <nav aria-label="Mobile">
                    <ul className="uppercase">
                      {navLinks.map((link) => (
                        <li key={link.href} className="w-full px-5 leading-15">
                          <Link
                            className="block"
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                      <li className="w-full px-5 leading-15">
                        <a
                          className="block"
                          href={site.resumeUrl}
                          download
                          onClick={() => setIsMenuOpen(false)}
                        >
                          resume (pdf)
                        </a>
                      </li>
                    </ul>
                  </nav>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </Container>
      </header>

      <div className="fixed top-[35%] left-0 z-800 hidden flex-col 2xl:flex">
        <ul>
          {site.socials.map((social) => {
            const { icon: Icon, className } = resolveSocialIcon(social.label);
            return (
              <li
                key={social.label}
                className={cn(
                  "-ml-25 flex h-15 w-40 items-center justify-between p-4 transition-[margin] duration-300 ease-out focus-within:-ml-1.25 hover:-ml-1.25",
                  className,
                )}
              >
                <a
                  className="flex w-full items-center justify-between text-white"
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <Icon size={30} aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
