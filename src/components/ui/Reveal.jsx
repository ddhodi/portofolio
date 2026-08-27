import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

/**
 * Scroll-triggered reveal: fades and lifts a block into place the first
 * time it enters the viewport, then leaves it alone (no repeated
 * replay on scroll up/down — that reads as decorative, not purposeful).
 *
 * Used at section/block granularity only (About's two columns, Skills'
 * toolbox + focus, Project's featured block + list, Contact's copy +
 * actions) — never per list item or per word, so it stays a single
 * quiet cue that content has arrived rather than a scroll-jacking
 * showcase.
 *
 * `prefers-reduced-motion` is already forced to a ~0ms transition
 * duration globally in `index.css`, so under that setting this
 * collapses to an instant, motionless appearance rather than being
 * disabled via a separate code path.
 */
const Reveal = ({ as: Tag = "div", delay = 0, className = "", children, ...props }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Reveal;

Reveal.propTypes = {
  as: PropTypes.elementType,
  delay: PropTypes.number,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
