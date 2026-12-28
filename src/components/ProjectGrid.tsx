import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaHeart } from "react-icons/fa6";
import Grid from "@/components/ui/Grid";
import { neoSurface } from "@/components/ui/NeoCard";
import { cn } from "@/lib/cn";
import type { ProjectView } from "@/lib/payload";

export default function ProjectGrid({ projects }: { projects: ProjectView[] }) {
  return (
    <Grid>
      {projects.map((project) => (
        <Link
          key={project.id}
          href={`/projects/${project.slug}`}
          className={cn(
            neoSurface,
            "group reveal hover:bg-none",
            "flex h-full w-full flex-col p-5",
          )}
        >
          <div className="relative h-55 overflow-hidden rounded-[10px] min-[640px]:h-[260px] min-[1100px]:h-[300px]">
            {project.image && (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 900px) 45vw, 30vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110 group-focus-visible:scale-110"
              />
            )}
          </div>

          <div className="flex items-start justify-between gap-3 pt-5">
            <h2 className="text-[22px] leading-[1.3] transition-colors duration-350 group-hover:text-brand group-focus-visible:text-brand">
              {project.title}
            </h2>
            <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-sm text-ink-muted">
              <FaHeart aria-hidden />
              {project.totalLike}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 uppercase">
            <span className="text-[13px] font-medium tracking-[0.08em]">{project.subtitle}</span>
            <span
              className="shrink-0 -rotate-45 text-brand opacity-0 transition-opacity duration-350 group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden
            >
              <FaArrowRight />
            </span>
          </div>
        </Link>
      ))}
    </Grid>
  );
}
