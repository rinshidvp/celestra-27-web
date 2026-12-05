import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-cel-off px-6 pt-32 pb-24 text-center text-cel-charcoal">
      <p className="label-kicker text-cel-deep">404 · Not Found</p>
      <h1 className="font-display mt-4 text-5xl leading-none md:text-7xl">
        Page not found
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-cel-charcoal/80">
        The page you requested does not exist in the CELESTRA &rsquo;27 programme.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="cta-pill">
          Return Home
        </Link>
        <Link
          href="/events"
          className="cta-ghost border-cel-charcoal text-cel-charcoal hover:bg-cel-charcoal hover:text-cel-cream"
        >
          Browse Events
        </Link>
      </div>
    </div>
  );
}
