import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProjects } from "@/lib/payload";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web applications I have built, with the technologies, features and live links.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="flex-1">
      <Section className="mt-12">
        <Container>
          <SectionHeading as="h1" eyebrow="Portfolio" title="All Projects" centered />
          <ProjectGrid projects={projects} />
        </Container>
      </Section>
    </main>
  );
}
