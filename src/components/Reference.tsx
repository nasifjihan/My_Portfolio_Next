import Image from "next/image";
import Container from "@/components/ui/Container";
import Grid from "@/components/ui/Grid";
import { neoSurface } from "@/components/ui/NeoCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { getReferences } from "@/lib/payload";

export default async function Reference() {
  const references = await getReferences();
  if (references.length === 0) return null;

  return (
    <Section id="references">
      <Container>
        <SectionHeading eyebrow="What people say" title="References" centered />

        <Grid>
          {references.map((reference) => (
            <figure key={reference.id} className={cn(neoSurface, "flex flex-col gap-6 p-6")}>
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
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
