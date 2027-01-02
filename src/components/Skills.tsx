import Image from "next/image";
import Container from "@/components/ui/Container";
import NeoCard from "@/components/ui/NeoCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getSkills } from "@/lib/payload";
import { resolveSkillIcon } from "@/lib/skill-icons";

export default async function Skills() {
  const skillGroups = await getSkills();

  return (
    <Section id="skills">
      <Container>
        <SectionHeading eyebrow="What I work with" title="Skills" centered />

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <NeoCard key={group.title} className="p-6">
              <h3 className="mb-4 text-xl">{group.title}</h3>

              <ul className="flex flex-wrap gap-2.5 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(118px,1fr))] sm:gap-3">
                {group.skills.map(({ name, icon, image }) => {
                  const Icon = resolveSkillIcon(name, icon);
                  return (
                    <li
                      key={name}
                      className="group flex items-center gap-2 rounded-[10px] bg-[linear-gradient(145deg,#e7ecf0,#ffffff)] px-3 py-2 text-[13px] font-medium text-ink shadow-[3px_3px_6px_#d3d9de,-3px_-3px_6px_#ffffff] transition-[transform,box-shadow,color] hover:-translate-y-[3px] hover:text-brand hover:shadow-[5px_6px_12px_#cfd6db,-4px_-4px_10px_#ffffff] sm:flex-col sm:justify-center sm:gap-2.5 sm:px-2.5 sm:py-4 sm:text-center"
                    >
                      {image ? (
                        <Image
                          src={image}
                          alt=""
                          width={26}
                          height={26}
                          className="size-[18px] shrink-0 object-contain sm:size-[26px]"
                        />
                      ) : (
                        <Icon
                          className="shrink-0 text-lg text-ink-muted transition-colors group-hover:text-brand sm:text-[26px]"
                          aria-hidden
                        />
                      )}
                      {name}
                    </li>
                  );
                })}
              </ul>
            </NeoCard>
          ))}
        </div>
      </Container>
    </Section>
  );
}
