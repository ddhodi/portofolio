import PropTypes from "prop-types";

/**
 * Eyebrow label above a section heading. Modelled on a printed
 * form/receipt field tag ("FIELD — About") rather than a 01/02/03
 * step marker, since the sections on this page aren't a real
 * sequence — About, Skills, Work and Contact carry no order.
 *
 * `title` renders as an actual `<h2>` (styled, not just sized like one) —
 * previously a plain `<span>`, which meant the page had no real heading
 * between Hero's `<h1>` and the `<h3>`/`<h4>` used further down inside
 * Project, so screen-reader heading navigation skipped every section
 * landmark entirely. Fixed as part of the Progress 10 accessibility audit.
 *
 * `note` is optional trailing metadata (e.g. a year range, a count)
 * printed the way a receipt annotates a line — small, muted, right-aligned.
 */
const SectionLabel = ({ field = "SECTION", title, note, headingId, className = "" }) => {
  return (
    <div className={`flex items-baseline justify-between border-b border-line pb-2 mb-8 tablet:mb-10 ${className}`}>
      <div className="flex items-baseline gap-3 font-mono">
        <span className="text-label uppercase tracking-[0.14em] text-ink-muted">{field}</span>
        <h2 id={headingId} className="text-h3 text-ink">{title}</h2>
      </div>
      {note && (
        <span className="font-mono text-caption text-ink-faint hidden MobileL:inline">{note}</span>
      )}
    </div>
  );
};

export default SectionLabel;

SectionLabel.propTypes = {
  field: PropTypes.string,
  title: PropTypes.string.isRequired,
  note: PropTypes.string,
  headingId: PropTypes.string,
  className: PropTypes.string,
};
