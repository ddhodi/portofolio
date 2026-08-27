import Container from "../../components/ui/Container";
import SectionLabel from "../../components/ui/SectionLabel";
import Reveal from "../../components/ui/Reveal";
import { SKILLS, CURRENT_FOCUS } from "../../constants";

/**
 * Two halves with different jobs: the toolbox is the stable, everyday
 * inventory (plain labeled chips — no percentage, no skill-level bar,
 * per the brief's own rule against fake stats). Current Focus is the
 * one line meant to be edited often, marked with a live status dot
 * rather than a date that would need updating in lockstep.
 */
const Skills = () => {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-16 pb-20 pt-4 tablet:pb-28 tablet:pt-12">
      <Container>
        <SectionLabel field="SECTION" title="Skills" note="Toolbox" headingId="skills-heading" />

        <Reveal as="ul" className="flex flex-wrap gap-3">
          {SKILLS.map((skill) => (
            <li
              key={skill.title}
              className="flex items-center gap-2 border border-line bg-paper-raised px-3 py-2 transition-colors duration-150 ease-out hover:border-stamp"
            >
              <img src={skill.image} alt="" aria-hidden="true" className="h-5 w-5" />
              <span className="font-mono text-caption uppercase tracking-[0.08em] text-ink">
                {skill.title}
              </span>
            </li>
          ))}
        </Reveal>

        <Reveal
          delay={100}
          className="mt-12 flex items-start gap-3 border-l-2 border-stamp pl-4 tablet:mt-16"
        >
          <span
            className="mt-1.5 h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-stamp"
            aria-hidden="true"
          />
          <div>
            <span className="font-mono text-label uppercase tracking-[0.14em] text-ink-faint">
              Current focus
            </span>
            <p className="mt-1 max-w-xl text-body text-ink-muted">{CURRENT_FOCUS}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default Skills;
