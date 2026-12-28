import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Skills from "@/components/Skills";
import { getSiteSettings } from "@/lib/payload";

export default async function HomePage() {
  const site = await getSiteSettings();

  return (
    <main className="flex-1 space-y-40">
      <Hero site={site} />
      <Portfolio />
      <Skills />
      <Experience />
      <Contact site={site} />
    </main>
  );
}
