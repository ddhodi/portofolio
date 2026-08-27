import PropTypes from "prop-types";

/**
 * Editorial content container. Keeps every section reading the same
 * width and gutter instead of each page re-inventing its own padding.
 * `max-w-5xl` (~64rem) matches a comfortable editorial column, not a
 * full-bleed dashboard layout.
 */
const Container = ({ as: Tag = "div", className = "", children, ...props }) => {
  return (
    <Tag className={`mx-auto w-full max-w-5xl px-5 MobileL:px-6 tablet:px-10 laptop:px-12 ${className}`} {...props}>
      {children}
    </Tag>
  );
};

export default Container;

Container.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
