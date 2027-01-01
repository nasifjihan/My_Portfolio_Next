import Certification from "@/components/Certification";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import ReferenceCarousel from "@/components/ReferenceCarousel";
import Skills from "@/components/Skills";
import { getReferences, getSiteSettings } from "@/lib/payload";

export default async function HomePage() {
  const [site, references] = await Promise.all([getSiteSettings(), getReferences()]);

  return (
    <main className="flex-1">
      <Hero site={site} />
      <Portfolio />
      <Skills />
      <Experience />
      <Certification limit={4} showAll />
      <ReferenceCarousel references={references} />
      <Contact site={site} />
    </main>
  );
}
