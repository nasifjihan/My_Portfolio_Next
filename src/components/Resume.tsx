import Container from "@/components/ui/Container";
import NeoCard from "@/components/ui/NeoCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { getResume, getSiteSettings, type ResumeView } from "@/lib/payload";

export function ResumeCard({ entry, className }: { entry: ResumeView; className?: string }) {
  return (
    <NeoCard className={cn("relative reveal p-6", className)}>
      <div className="flex flex-wrap items-start gap-x-4 gap-y-3">
        <div className="min-w-40 flex-1">
          <h3 className="text-xl">{entry.title}</h3>
          <p className="mt-1 text-sm text-ink-muted">{entry.year}</p>
        </div>
        <span className="rounded-md bg-[linear-gradient(145deg,#e2e8ec,#ffffff)] px-3 py-1.5 text-[13px] font-semibold text-brand shadow-neu">
          {entry.rate}
        </span>
      </div>

      <p className="mt-4 border-t border-line pt-4 text-[15px] leading-7">{entry.desc}</p>
    </NeoCard>
  );
}

export default async function Resume() {
  const [resume, site] = await Promise.all([getResume(), getSiteSettings()]);
  const columns = [
    { category: "education", title: "Education", range: site.educationRange },
    { category: "experience", title: "Job Experience", range: site.experienceRange },
  ] as const;

  return (
    <Section id="resume">
      <Container>
        <SectionHeading
          eyebrow={`${site.yearsOfExperience} years of experience`}
          title="My Resume"
          centered
        />

        <div className="flex flex-col gap-8 min-[900px]:flex-row min-[900px]:gap-[5%] xl:gap-[6%]">
          {columns.map(({ category, title, range }) => (
            <div key={category} className="timeline-rail relative flex-1">
              <div className="mb-6 min-[900px]:pl-14">
                <p className="text-sm tracking-[2px] text-brand">{range}</p>
                <h3 className="text-2xl text-ink">{title}</h3>
              </div>

              <div className="min-[900px]:pl-14">
                {resume
                  .filter((entry) => entry.category === category)
                  .map((entry) => (
                    <ResumeCard key={entry.id} entry={entry} className="timeline-marker mb-6" />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
