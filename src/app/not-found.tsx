import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="font-heading text-7xl font-bold text-gold md:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">Page Not Found</h1>
        <p className="mt-4 max-w-lg text-lg text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <ButtonLink href="/" variant="navy" className="mt-8">
          Back to Home
        </ButtonLink>
      </div>
    </section>
  );
}
