import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** "h1" for the one title of a page. */
  as?: "h1" | "h2";
  centered?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  as: Title = "h2",
  centered = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-8 md:mb-10", centered && "text-center", className)}>
      <p className="text-sm tracking-[2px] text-brand uppercase">{eyebrow}</p>
      <Title className="text-[clamp(1.75rem,3.6vw,44px)] leading-[1.2] text-ink">{title}</Title>
    </div>
  );
}
