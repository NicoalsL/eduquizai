import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";
import "./ActionButton.css";

type ActionButtonVariant = "primary" | "outline";

type ActionButtonOwnProps = {
  variant?: ActionButtonVariant;
  children: ReactNode;
};

type ActionButtonAsLink = ActionButtonOwnProps & LinkProps & { to: string };

type ActionButtonAsButton = ActionButtonOwnProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: never };

type ActionButtonProps = ActionButtonAsLink | ActionButtonAsButton;

export default function ActionButton({ variant = "primary", children, className, ...rest }: ActionButtonProps) {
  const classes = ["btn", `btn-${variant}`, className].filter(Boolean).join(" ");

  const content = (
    <>
      <span className="btn-shadow" aria-hidden="true"></span>
      <span className="btn-front">{children}</span>
    </>
  );

  if (rest.to) {
    return (
      <Link className={classes} {...(rest as LinkProps)}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
