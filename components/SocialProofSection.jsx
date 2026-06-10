import { SectionHeader } from "./SectionHeader";

export function SocialProofSection({
  id,
  eyebrow,
  title,
  testimonials = [],
  metrics = []
}) {
  return (
    <section id={id} className="bg-paper px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeader eyebrow={eyebrow} title={title} />
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-ink/10 bg-white p-5"
                >
                  <p className="text-3xl font-black text-clay">{metric.value}</p>
                  <p className="mt-1 text-sm font-semibold text-ink/65">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:pt-10">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm"
              >
                <blockquote className="text-base font-semibold leading-7 text-ink">
                  "{testimonial.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-black text-ink">{testimonial.name}</p>
                  <p className="text-sm text-ink/60">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
