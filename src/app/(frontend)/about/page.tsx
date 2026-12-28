import Image from "next/image";
import Certification from "@/components/Certification";
import Reference from "@/components/Reference";
import Resume from "@/components/Resume";
import Container from "@/components/ui/Container";
import NeoCard from "@/components/ui/NeoCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAbout, getReferences, getSiteSettings } from "@/lib/payload";

export async function generateMetadata() {
  const about = await getAbout();

  return {
    title: "About",
    description: about.intro,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const [about, site, references] = await Promise.all([
    getAbout(),
    getSiteSettings(),
    getReferences(),
  ]);

  return (
    <main className="flex-1">
      <Section className="mt-12">
        <Container>
          <SectionHeading eyebrow={about.eyebrow || "ABOUT ME"} title={about.heading} />

          <div className="flex flex-col gap-10 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-[5%]">
            {about.image && (
              <div className="mx-auto w-full max-w-100 shrink-0 min-[900px]:mx-0 min-[900px]:w-[38%]">
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-[10px] shadow-neu">
                  <Image
                    src={about.image}
                    alt={site.name}
                    fill
                    priority
                    sizes="(max-width: 900px) 90vw, 380px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            <div className="min-w-0 flex-1">
              {about.intro && (
                <p className="text-[19px] leading-[1.75] font-medium text-ink">{about.intro}</p>
              )}

              <div className="mt-5 space-y-4 text-base leading-[1.8] text-ink-muted">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {about.stats.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {about.stats.map((stat) => (
                    <NeoCard key={stat.label} className="p-4 text-center">
                      <p className="text-[clamp(1.5rem,3vw,2rem)] font-bold text-brand">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[13px] text-ink-muted">{stat.label}</p>
                    </NeoCard>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {about.highlights.length > 0 && (
        <Section>
          <Container>
            <SectionHeading eyebrow="WHAT I DO" title="Areas of Expertise" centered />

            <div className="grid grid-cols-1 gap-[35px] sm:grid-cols-2">
              {about.highlights.map((item) => (
                <NeoCard key={item.title} className="p-8">
                  <h3 className="text-xl text-ink">{item.title}</h3>
                  {item.desc && (
                    <p className="mt-3 text-[15px] leading-7 text-ink-muted">{item.desc}</p>
                  )}
                </NeoCard>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Resume />
      <Certification />
      <Reference references={references} />
    </main>
  );
}
