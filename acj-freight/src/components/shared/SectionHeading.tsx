interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${align === "center" ? "text-center" : ""}`}>
      <h2
        className={`font-serif text-3xl lg:text-4xl font-bold mb-4 ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-warm"}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-gold ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}
