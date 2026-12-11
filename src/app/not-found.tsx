import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-6 text-6xl md:text-8xl">
        This file seems to be <em>misplaced.</em>
      </h1>
      <p className="mt-6 max-w-lg text-lg text-ink-2">
        The page you were looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
      </p>
      <ButtonLink href="/" className="mt-10">
        Back to home
      </ButtonLink>
    </section>
  );
}
