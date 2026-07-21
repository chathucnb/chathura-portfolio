import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <p className="text-eyebrow font-semibold tracking-[0.14em] text-ink/40 uppercase">404</p>
      <h1 className="font-display text-h3 font-medium text-ink">Page not found.</h1>
      <p className="max-w-sm text-ink/50">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Button href="/" variant="primary">
        Back home
      </Button>
    </Container>
  );
}
