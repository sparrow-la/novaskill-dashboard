import { Section } from "../ui/Section";
import { getResearchConclusionIntro, ResearchConclusion } from "../ResearchConclusion";

export function StaffSection() {
  const { title, lead } = getResearchConclusionIntro();

  return (
    <Section id="staff" eyebrow="07 · Итоги исследования" title={title} lead={lead}>
      <ResearchConclusion />
    </Section>
  );
}
