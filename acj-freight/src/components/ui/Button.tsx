import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "default" | "lg";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

const variants = {
  primary:
    "bg-gold text-white hover:bg-gold-dark shadow-sm hover:shadow-gold",
  secondary:
    "border-[1.5px] border-gold text-gold hover:bg-gold hover:text-white",
  ghost:
    "text-gold hover:bg-gold/8",
  dark:
    "bg-white text-charcoal hover:bg-offwhite",
};

const sizes = {
  default: "px-7 py-3 text-sm",
  lg: "px-9 py-4 text-base",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "default",
  type = "button",
  disabled = false,
  className = "",
  onClick,
}: ButtonProps) {
  const baseClasses = `inline-flex items-center justify-center gap-2 font-semibold tracking-[0.06em] uppercase rounded-md transition-all duration-300 ${variants[variant]} ${sizes[size]} ${
    disabled ? "opacity-50 cursor-not-allowed" : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
