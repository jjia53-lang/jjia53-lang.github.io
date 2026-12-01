import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost" | "ink-primary" | "ink-secondary";
type ButtonSize = "sm" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-foreground-inverse hover:bg-primary-hover active:bg-primary-active border border-transparent",
  secondary:
    "bg-surface text-foreground border border-border-strong hover:border-foreground hover:bg-surface-elevated",
  ghost:
    "bg-transparent text-foreground-secondary border border-transparent hover:bg-background-muted hover:text-foreground",
  "ink-primary":
    "bg-primary text-white border border-transparent hover:bg-[#3567e8] active:bg-primary-hover",
  "ink-secondary":
    "bg-transparent text-ink-text border border-white/25 hover:border-white/50 hover:bg-white/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-5 text-[0.9375rem]",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;

  const classes = cx(
    "inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold transition-site",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as ButtonAsButton;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
