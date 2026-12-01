import Link from "next/link";
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import ScrollLink from "@/components/ui/ScrollLink";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

type ButtonBaseProps = {
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
};

type ButtonAsButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const variantClasses: Record<ButtonVariant, string> = {
  // saffron glow + a light sweep across the button on hover
  primary:
    "bg-primary text-ink hover:bg-primary-dark hover:shadow-[0_10px_28px_-10px_var(--primary)] before:pointer-events-none before:absolute before:-z-10 before:inset-y-0 before:-left-full before:w-1/2 before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/45 before:to-transparent before:transition-[left] before:duration-700 before:ease-out hover:before:left-[150%] motion-reduce:before:hidden",
  secondary: "bg-ink text-white hover:bg-ink/85 hover:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]",
  // thin outline for dark sections
  outline: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

const baseClasses =
  "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-sans font-semibold " +
  // lift on hover, press down on click
  "transition-[color,background-color,border-color,box-shadow,translate,scale] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] " +
  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 " +
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60";

const Button = (props: ButtonProps) => {
  const { children, icon, iconPosition = "right", className, variant = "primary", size = "md", href, ...rest } = props;

  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  const content = (
    <>
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </>
  );

  if (href) {
    // in-page section: scroll without changing the URL
    if (href.startsWith("#")) {
      return (
        <ScrollLink href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {content}
        </ScrollLink>
      );
    }

    // plain anchor for external and protocol links
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      return (
        <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...(rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">)}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
};

export default Button;
