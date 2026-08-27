import PropTypes from "prop-types";

const base =
  "inline-flex items-center gap-2 font-mono text-label uppercase tracking-[0.12em] px-5 py-3 transition-colors duration-150 ease-out";

const variants = {
  // The one filled, saturated moment on a page — used the way a stamp marks
  // one line on a form, not as the default button treatment everywhere.
  primary: "bg-stamp text-paper hover:bg-ink",
  // Default, quiet action: ink outline on paper.
  ghost: "border border-ink text-ink hover:bg-ink hover:text-paper",
};

/**
 * `as="a"` renders an anchor (external links, mailto, downloads);
 * default renders a <button> for in-page actions.
 */
const Button = ({ as = "button", variant = "primary", className = "", children, ...props }) => {
  const Tag = as;
  return (
    <Tag className={`${base} ${variants[variant] ?? variants.primary} ${className}`} {...props}>
      {children}
    </Tag>
  );
};

export default Button;

Button.propTypes = {
  as: PropTypes.elementType,
  variant: PropTypes.oneOf(["primary", "ghost"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
