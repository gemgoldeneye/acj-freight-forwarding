import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  goldBorder?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  goldBorder = false,
}: CardProps) {
  return (
    <div
      className={`bg-white border border-light rounded-xl p-8 transition-all duration-300 ${
        goldBorder ? "border-t-[3px] border-t-transparent" : ""
      } ${
        hover
          ? "hover:shadow-lg hover:-translate-y-1 " +
            (goldBorder ? "hover:border-t-gold" : "")
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
