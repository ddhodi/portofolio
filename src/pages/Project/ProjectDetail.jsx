import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Button from "../../components/ui/Button";

/**
 * In-page fullscreen overlay, not a new route and not a boxed modal
 * floating over a dimmed backdrop — it takes over the viewport using
 * the same paper surface as the rest of the site, styled as a single
 * document (Overview / Problem / Solution / Stack) rather than a
 * generic popup with a screenshot slapped on top.
 */
const ProjectDetail = ({ project, onClose }) => {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-paper"
    >
      <div className="mx-auto min-h-screen max-w-3xl px-5 py-10 MobileL:px-6 tablet:px-10 tablet:py-16">
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-ink-muted">
            Project detail
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="font-mono text-label uppercase tracking-[0.14em] text-ink transition-colors duration-150 ease-out hover:text-stamp"
          >
            Close ✕
          </button>
        </div>

        <h2 id="project-detail-title" className="mt-6 font-mono text-h2 text-ink">
          {project.title}
        </h2>

        <div className="mt-6 border border-line bg-paper-raised">
          <img src={project.image} alt={project.title} className="w-full" />
        </div>

        <dl className="mt-10 space-y-8">
          <div>
            <dt className="font-mono text-label uppercase tracking-[0.14em] text-ink-faint">
              Overview
            </dt>
            <dd className="mt-2 text-body text-ink-muted">{project.overview}</dd>
          </div>
          <div>
            <dt className="font-mono text-label uppercase tracking-[0.14em] text-ink-faint">
              Problem
            </dt>
            <dd className="mt-2 text-body text-ink-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-label uppercase tracking-[0.14em] text-ink-faint">
              Solution
            </dt>
            <dd className="mt-2 text-body text-ink-muted">{project.solution}</dd>
          </div>
          <div>
            <dt className="font-mono text-label uppercase tracking-[0.14em] text-ink-faint">
              Stack
            </dt>
            <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-caption uppercase tracking-[0.08em] text-ink">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </dd>
          </div>
        </dl>

        {project.link && (
          <div className="mt-10 border-t border-line pt-8">
            <Button as="a" href={project.link} target="_blank" rel="noopener noreferrer">
              Visit site ↗
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;

ProjectDetail.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    overview: PropTypes.string.isRequired,
    problem: PropTypes.string.isRequired,
    solution: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    link: PropTypes.string,
  }),
  onClose: PropTypes.func.isRequired,
};
