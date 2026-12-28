"use cache";

import { cacheTag } from "next/cache";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { getSiteSettings } from "@/lib/payload";
import { CONTENT_TAGS } from "@/lib/revalidate";

export default async function Footer() {
  cacheTag(CONTENT_TAGS.siteSettings);

  const site = await getSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="mb-5">
      <Container className="mt-20 text-center">
        <div className="mx-auto mt-5 mb-2 w-12 cursor-pointer">
          <Image
            src="/image/nasif-profile.jpg"
            alt={site.name}
            width={50}
            height={50}
            className="size-12 rounded-full"
          />
        </div>
        <p className="font-semibold">{site.name}</p>
        {/* On phones the side padding keeps this clear of the scroll-to-top button. */}
        <p className="mt-2 px-14 text-balance sm:px-0">
          © {year}. All rights reserved by {site.name}.
        </p>
      </Container>
    </footer>
  );
}
