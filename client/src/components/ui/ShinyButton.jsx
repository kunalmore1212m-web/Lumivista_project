import "./shiny-button.css";

function ShinyButton({ children, href, onClick, className = "", ...props }) {
  const sharedClassName = `shiny-cta ${className}`.trim();

  if (href) {
    return (
      <a className={sharedClassName} href={href} onClick={onClick} {...props}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={sharedClassName} type="button" onClick={onClick} {...props}>
      <span>{children}</span>
    </button>
  );
}

export default ShinyButton;
