import Container from "@/components/shared/Container";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-padding">
      <Container className="text-center">
        <div className="max-w-md mx-auto">
          <span className="text-6xl font-serif font-bold text-gold">404</span>
          <h1 className="font-serif text-3xl font-bold text-charcoal mt-4 mb-3">
            Page Not Found
          </h1>
          <p className="text-warm mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/">
              Go Home <ArrowRight size={16} />
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Support
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
