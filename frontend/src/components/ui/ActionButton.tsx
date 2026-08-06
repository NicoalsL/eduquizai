import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import "./ActionButton.css";

type ActionButtonVariant = "primary" | "outline";

type ActionButtonOwnProps = {
  variant?: ActionButtonVariant;
  children: ReactNode;
};

type ActionButtonAsLink = ActionButtonOwnProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ActionButtonAsButton = ActionButtonOwnProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type ActionButtonProps = ActionButtonAsLink | ActionButtonAsButton;

export default function ActionButton({ variant = "primary", children, className, ...rest }: ActionButtonProps) {
  const classes = ["btn", `btn-${variant}`, className].filter(Boolean).join(" ");

  const content = (
    <>
      <span className="btn-shadow" aria-hidden="true"></span>
      <span className="btn-front">{children}</span>
    </>
  );

  if (rest.href) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
