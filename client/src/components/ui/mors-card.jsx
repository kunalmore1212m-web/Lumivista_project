import './mors-card.css';

function cx(...values) {
  return values.filter(Boolean).join(' ');
}

export function Card({
  as: Component = 'div',
  elevation = 'raised',
  padding = 'md',
  hover = false,
  interactive = false,
  className,
  children,
  ...rest
}) {
  return (
    <Component
      className={cx(
        'mors-card',
        `mors-card--${elevation}`,
        padding !== 'md' && `mors-card--padding-${padding}`,
        (hover || interactive) && 'mors-card--hover',
        interactive && 'mors-card--interactive',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function CardHeader({ title, subtitle, actions, className, children, ...rest }) {
  return (
    <div className={cx('mors-card-header', className)} {...rest}>
      <div className="mors-card-heading">
        {title && <h3 className="mors-card-title">{title}</h3>}
        {subtitle && <p className="mors-card-subtitle">{subtitle}</p>}
        {children}
      </div>
      {actions && <div className="mors-card-actions">{actions}</div>}
    </div>
  );
}

export function CardBody({ className, children, ...rest }) {
  return <div className={cx('mors-card-body', className)} {...rest}>{children}</div>;
}

export function CardFooter({ className, children, ...rest }) {
  return <div className={cx('mors-card-footer', className)} {...rest}>{children}</div>;
}

export function CardMedia({ ratio = '16 / 9', className, style, children, ...rest }) {
  return (
    <div className={cx('mors-card-media', className)} style={{ aspectRatio: ratio, ...style }} {...rest}>
      {children}
    </div>
  );
}

export default Card;
