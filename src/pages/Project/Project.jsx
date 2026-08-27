import { useState } from "react";
import Container from "../../components/ui/Container";
import SectionLabel from "../../components/ui/SectionLabel";
import Reveal from "../../components/ui/Reveal";
import ProjectDetail from "./ProjectDetail";
import { PROJECTS } from "../../constants";

// Decided here (was left open at Progress 1): KratonTech POS is the one
// project that's actually shipped and in daily use by a real store owner,
// and it's the project this whole design direction is grounded in — so
// it's the one given a larger, featured treatment. The rest are listed
// as itemized rows instead of repeating the same card shape four times.
const FEATURED_TITLE = "KratonTech POS";

const Project = () => {
  const [selected, setSelected] = useState(null);

  const featured = PROJECTS.find((project) => project.title === FEATURED_TITLE);
  const rest = PROJECTS.filter((project) => project.title !== FEATURED_TITLE);
  const restStartIndex = featured ? 2 : 1;

  return (
    <section id="project" aria-labelledby="project-heading" className="scroll-mt-16 pb-20 pt-4 tablet:pb-28 tablet:pt-12">
      <Container>
        <SectionLabel field="SECTION" title="Work" note={`${PROJECTS.length} shipped`} headingId="project-heading" />

        {featured && (
          <Reveal className="mt-2 grid gap-6 tablet:grid-cols-12 tablet:items-center tablet:gap-10">
            <div className="tablet:col-span-7">
              <button
                type="button"
                onClick={() => setSelected(featured)}
                className="group block w-full border border-line bg-paper-raised text-left"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full transition-[filter] duration-300 ease-out group-hover:brightness-95"
                />
              </button>
            </div>
            <div className="tablet:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-label uppercase tracking-[0.14em] text-stamp">
                <span className="h-1.5 w-1.5 rounded-full bg-stamp" aria-hidden="true" />
                Featured
              </span>
              <h3 className="mt-3 font-mono text-h2 text-ink">{featured.title}</h3>
              <p className="mt-3 text-body text-ink-muted">{featured.description}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-caption uppercase tracking-[0.08em] text-ink-faint">
                {featured.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setSelected(featured)}
                className="mt-5 inline-block font-mono text-label uppercase tracking-[0.1em] text-ink underline decoration-line underline-offset-4 decoration-1 transition-colors duration-150 ease-out hover:decoration-stamp hover:text-stamp"
              >
                View details
              </button>
            </div>
          </Reveal>
        )}

        {/* Remaining work as itemized rows — a ledger list, not a repeated card grid. */}
        <Reveal as="ul" delay={100} className="mt-16 border-t border-line tablet:mt-20">
          {rest.map((project, index) => (
            <li key={project.title} className="group border-b border-line">
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-6 text-left transition-colors duration-150 ease-out hover:bg-stamp-soft tablet:grid-cols-[3rem_1fr_auto] tablet:items-center tablet:gap-x-8"
              >
                <span className="font-mono text-caption text-ink-faint tabular-nums transition-colors duration-150 ease-out group-hover:text-stamp">
                  {String(restStartIndex + index).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-mono text-h3 text-ink">{project.title}</h4>
                  <p className="mt-1 max-w-xl text-caption text-ink-muted tablet:text-body">
                    {project.description}
                  </p>
                </div>
                <ul className="col-span-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-caption uppercase tracking-[0.08em] text-ink-faint tablet:col-span-1 tablet:justify-end">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </button>
            </li>
          ))}
        </Reveal>
      </Container>

      {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};

export default Project;
