import React from "react";

/**
 * Inline text link for prose (About copy, contact list, footer).
 * Underline sits on the ink color at rest and switches to the stamp
 * accent on hover/focus — no color-only link treatment, no blue.
 */
const TextLink = ({ href, className = "", children, ...props }) => {
  return (
    <a
      href={href}
      className={`underline decoration-line underline-offset-4 decoration-1 hover:decoration-stamp hover:text-stamp transition-colors duration-150 ease-out ${className}`}
      {...props}
    >
      {children}
    </a>
  );
};

export default TextLink;
