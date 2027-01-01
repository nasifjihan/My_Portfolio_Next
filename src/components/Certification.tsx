import Image from "next/image";
import { FaChevronRight } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import { neoSurface } from "@/components/ui/NeoCard";
import { NeoLink } from "@/components/ui/NeoButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { getCertifications } from "@/lib/payload";

type CertificationProps = {
  /** Show only the first N entries — used by the home page teaser. */
  limit?: number;
  /** Show the link back to the full list on the About page. */
  showAll?: boolean;
};

export default async function Certification({ limit, showAll = false }: CertificationProps = {}) {
  const all = await getCertifications();
  const certifications = limit === undefined ? all : all.slice(0, limit);

  return (
    <Section id="certification">
      <Container>
        <SectionHeading eyebrow="MY COURSES & CERTIFICATIONS" title="Certifications" centered />

        <ul className="grid gap-4 lg:grid-cols-2">
          {certifications.map((item) => (
            <li key={item.id} className={cn(neoSurface, "relative flex items-center gap-4 p-4")}>
              {item.image && (
                <Image
                  src={item.image}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 flex-none rounded-full bg-gray-50 object-cover"
                />
              )}
              <div className="min-w-0">
                <h3 className="text-[15px] leading-6">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors after:absolute after:inset-0 hover:text-brand"
                    >
                      {item.name}
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                <p className="text-[13px] text-ink-muted">
                  {[item.company, item.date].filter(Boolean).join(" · ")}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {showAll && (
          <div className="mt-10 text-center">
            <NeoLink href="/about#certification" className="font-semibold text-brand">
              ALL CERTIFICATIONS <FaChevronRight aria-hidden />
            </NeoLink>
          </div>
        )}
      </Container>
    </Section>
  );
}
