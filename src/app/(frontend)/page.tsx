import Certification from "@/components/Certification";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Reference from "@/components/Reference";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";
import { getProjects, getReferences, getSiteSettings } from "@/lib/payload";

export default async function HomePage() {
  const [site, projects, references] = await Promise.all([
    getSiteSettings(),
    getProjects(),
    getReferences(),
  ]);

  return (
    <main className="flex-1 space-y-40">
      <Hero site={site} />
      <Features />
      <Skills />
      <Portfolio projects={projects} />
      <Resume />
      <Certification />
      <Reference references={references} />
      <Contact site={site} />
    </main>
  );
}
