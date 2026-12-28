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

              <ul className="flex flex-wrap gap-2">
                {group.skills.map((name) => {
                  const Icon = resolveSkillIcon(name);
                  return (
                    <li
                      key={name}
                      className="group flex items-center gap-1.5 rounded-md bg-white/70 px-2.5 py-1 text-[13px] leading-5 font-medium transition-colors hover:bg-white hover:text-brand"
                    >
                      <Icon
                        className="shrink-0 text-base text-ink-muted transition-colors group-hover:text-brand"
                        aria-hidden
                      />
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
