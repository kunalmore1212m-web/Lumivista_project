import { Link } from "react-router-dom";

/**
 * Reusable ShinyButton adapted from 21st.dev (@designali-in/shiny-button)
 * for Vite + React (JavaScript) using styles defined in src/styles.css.
 * Supports button (default), internal react-router Link (`to`), or anchor (`href`).
 */
export function ShinyButton({
  children,
  onClick,
  className = "",
  to,
  href,
  type = "button",
  ...rest
}) {
  const classes = `shiny-cta ${className}`.trim();

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick} {...rest}>
        <span>{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick} {...rest}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick} {...rest}>
      <span>{children}</span>
    </button>
  );
}

export default ShinyButton;
