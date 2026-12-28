import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaChevronRight, FaGithub, FaHeart } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import NeoCard from "@/components/ui/NeoCard";
import { NeoLink } from "@/components/ui/NeoButton";
import Section from "@/components/ui/Section";
import { getProjectBySlug, getProjects } from "@/lib/payload";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} — Case Study`;

  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description: project.description,
      images: project.image ? [{ url: project.image, alt: project.title }] : [],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="flex-1">
      <Section className="mt-12">
        <Container>
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-[1px] text-brand uppercase transition-opacity hover:opacity-70"
          >
            <FaArrowLeft aria-hidden /> Back to portfolio
          </Link>

          <div className="mt-8">
            <p className="text-base tracking-[2px] text-brand uppercase">{project.category}</p>
            <h1 className="mt-1 text-[clamp(2rem,5vw,60px)] leading-[1.15] text-ink">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-3 max-w-3xl text-lg leading-[1.6] text-ink-muted">
                {project.subtitle}
              </p>
            )}
          </div>
        </Container>
      </Section>

      {project.image && (
        <Section className="mt-0">
          <Container>
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-[10px] shadow-neu">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="92vw"
                className="object-cover"
              />
            </div>
          </Container>
        </Section>
      )}

      <Section>
        <Container className="grid gap-10 min-[900px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="text-2xl text-ink">Project overview</h2>
            <p className="mt-4 text-[17px] leading-[1.75] text-ink-muted">{project.description}</p>

            {project.features.length > 0 && (
              <>
                <h2 className="mt-10 text-2xl text-ink">Key features</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink-muted">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="min-[900px]:sticky min-[900px]:top-[14vh] min-[900px]:self-start">
            <NeoCard className="p-6">
              {project.technologies.length > 0 && (
                <>
                  <h3 className="text-lg font-semibold text-ink">Technologies used</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-[linear-gradient(145deg,#e2e8ec,#ffffff)] px-3 py-1.5 text-[13px] font-medium text-brand shadow-neu"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {project.totalLike && (
                <div className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
                  <FaHeart aria-hidden />
                  {project.totalLike} likes
                </div>
              )}

              {project.view && (
                <NeoLink
                  href={project.view}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full font-semibold text-brand"
                >
                  VISIT LIVE SITE <FaChevronRight aria-hidden />
                </NeoLink>
              )}

              {project.github && (
                <NeoLink
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full font-semibold text-brand"
                >
                  SOURCE CODE <FaGithub aria-hidden />
                </NeoLink>
              )}
            </NeoCard>
          </aside>
        </Container>
      </Section>
    </main>
  );
}
