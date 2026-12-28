import { FaChevronRight } from "react-icons/fa6";
import ProjectGrid from "@/components/ProjectGrid";
import Container from "@/components/ui/Container";
import { NeoLink } from "@/components/ui/NeoButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProjects } from "@/lib/payload";

export default async function Portfolio() {
  const projects = await getProjects();

  return (
    <Section id="portfolio">
      <Container>
        <SectionHeading eyebrow="Portfolio" title="Featured Projects" centered />
        <ProjectGrid projects={projects.slice(0, 3)} />

        <div className="mt-12 text-center">
          <NeoLink href="/projects" className="font-semibold text-brand">
            ALL PROJECTS <FaChevronRight aria-hidden />
          </NeoLink>
        </div>
      </Container>
    </Section>
  );
}
