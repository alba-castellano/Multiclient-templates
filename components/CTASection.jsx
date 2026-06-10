export function CTASection({ title, text, primaryCta, secondaryCta }) {
  return (
    <section className="bg-ink px-5 py-20 text-white sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/70">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-clay px-6 text-sm font-black text-white transition hover:bg-white hover:text-ink focus:outline-none focus:ring-4 focus:ring-clay/30"
            href={primaryCta.href}
          >
            {primaryCta.label}
          </a>
          {secondaryCta ? (
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/25 px-6 text-sm font-black text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
              href={secondaryCta.href}
            >
              {secondaryCta.label}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
