import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Typed from "typed.js";

/**
 * Thin wrapper around typed.js. `strings` is the only thing callers
 * usually need to change; timing defaults are tuned for a measured,
 * editorial pace rather than a frantic terminal-style type-on.
 *
 * The animated span is hidden from assistive tech (`aria-hidden`) and
 * paired with a static `sr-only` list of the same roles — added during
 * the Progress 10 accessibility audit, since a screen reader has no
 * reason to sit through character-by-character typing/deleting to get
 * the same three words a sighted visitor reads instantly.
 */
const TypingAnimation = ({ strings = ["Front-end Developer."], className = "typing-text" }) => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings,
      loop: true,
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1400,
    });

    return () => {
      typed.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strings.join("|")]);

  return (
    <>
      <span ref={el} className={className} aria-hidden="true" />
      <span className="sr-only">{strings.join(", ")}</span>
    </>
  );
};

export default TypingAnimation;

TypingAnimation.propTypes = {
  strings: PropTypes.arrayOf(PropTypes.string),
  className: PropTypes.string,
};
