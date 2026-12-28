import { cn } from "@/lib/cn";

type SectionProps = React.ComponentPropsWithoutRef<"section">;

export default function Section({ className, ...props }: SectionProps) {
  return <section className={cn("mt-[clamp(4rem,8vw,6rem)]", className)} {...props} />;
}
