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

              <ul className="grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-3">
                {group.skills.map((name) => {
                  const Icon = resolveSkillIcon(name);
                  return (
                    <li
                      key={name}
                      className="group flex flex-col items-center justify-center gap-2.5 rounded-[10px] bg-[linear-gradient(145deg,#e7ecf0,#ffffff)] px-2.5 py-4 text-center text-[13px] font-medium text-ink shadow-[3px_3px_6px_#d3d9de,-3px_-3px_6px_#ffffff] transition-[transform,box-shadow,color] hover:-translate-y-[3px] hover:text-brand hover:shadow-[5px_6px_12px_#cfd6db,-4px_-4px_10px_#ffffff]"
                    >
                      <Icon
                        className="shrink-0 text-[26px] text-ink-muted transition-colors group-hover:text-brand"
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
