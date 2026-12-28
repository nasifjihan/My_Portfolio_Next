import { FaChevronRight } from "react-icons/fa6";
import { ResumeCard } from "@/components/Resume";
import Container from "@/components/ui/Container";
import { NeoLink } from "@/components/ui/NeoButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getResume, getSiteSettings } from "@/lib/payload";

/** The latest jobs, for the home page. The full resume is on the About page. */
export default async function Experience() {
  const [resume, site] = await Promise.all([getResume(), getSiteSettings()]);
  const jobs = resume.filter((entry) => entry.category === "experience").slice(0, 2);

  return (
    <Section id="experience">
      <Container>
        <SectionHeading
          eyebrow={`${site.yearsOfExperience} years of experience`}
          title="Recent Experience"
          centered
        />

        <div className="grid gap-8 min-[900px]:grid-cols-2">
          {jobs.map((entry) => (
            <ResumeCard key={entry.id} entry={entry} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <NeoLink href="/about#resume" className="font-semibold text-brand">
            FULL RESUME <FaChevronRight aria-hidden />
          </NeoLink>
        </div>
      </Container>
    </Section>
  );
}
