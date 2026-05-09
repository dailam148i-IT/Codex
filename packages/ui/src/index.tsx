import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({
  className,
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn('ui-button', `ui-button--${variant}`, className)}
      type={type}
      {...props}
    />
  );
}

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
};

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return <span className={cn('ui-badge', `ui-badge--${tone}`, className)} {...props} />;
}

export type StatusCardProps = HTMLAttributes<HTMLElement> & {
  title: string;
  value: string;
  description?: string;
  action?: ReactNode;
};

export function StatusCard({
  action,
  className,
  description,
  title,
  value,
  ...props
}: StatusCardProps) {
  return (
    <section className={cn('ui-status-card', className)} {...props}>
      <div>
        <p className="ui-status-card__title">{title}</p>
        <strong className="ui-status-card__value">{value}</strong>
        {description ? (
          <p className="ui-status-card__description">{description}</p>
        ) : null}
      </div>
      {action ? <div className="ui-status-card__action">{action}</div> : null}
    </section>
  );
}
