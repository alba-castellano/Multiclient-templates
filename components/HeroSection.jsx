export function HeroSection({
  eyebrow,
  title,
  text,
  primaryCta,
  secondaryCta,
  trustText,
  stats = [],
  nav
}) {
  return (
    <section className="relative isolate min-h-[92svh] overflow-hidden bg-ink text-white">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-75"
        style={{ backgroundImage: "url('/hero-acquisition-system.png')" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/72 to-ink" />

      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a className="text-base font-black tracking-wide" href="#">
          {nav.logo}
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {nav.links.map((link) => (
            <a
              key={link.href}
              className="text-sm font-semibold text-white/75 transition hover:text-white"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          className="inline-flex min-h-10 items-center rounded-md bg-white px-4 text-sm font-bold text-ink transition hover:bg-skyglass"
          href={nav.cta.href}
        >
          {nav.cta.label}
        </a>
      </header>

      <div className="mx-auto flex min-h-[calc(92svh-88px)] max-w-7xl items-end px-5 pb-12 pt-16 sm:px-8 lg:pb-16">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-skyglass">
            {eyebrow}
          </p>
          <h1 className="max-w-5xl text-4xl font-black leading-[1.02] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
            {text}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-clay px-6 text-sm font-black text-white transition hover:bg-white hover:text-ink focus:outline-none focus:ring-4 focus:ring-clay/30"
              href={primaryCta.href}
            >
              {primaryCta.label}
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/30 px-6 text-sm font-black text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
              href={secondaryCta.href}
            >
              {secondaryCta.label}
            </a>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-white/65">
            {trustText}
          </p>
          <div className="mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur"
              >
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
