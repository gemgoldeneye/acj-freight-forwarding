import Container from "@/components/shared/Container";

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="relative bg-charcoal overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(201,168,76,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(201,168,76,0.2) 0%, transparent 50%)",
          }}
        />
      </div>
      <Container className="relative py-20 lg:py-28 text-center">
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-white/60 max-w-2xl mx-auto">{subtitle}</p>
        )}
        <div className="mt-6 h-[3px] w-16 rounded-full bg-gold mx-auto" />
      </Container>
    </section>
  );
}
