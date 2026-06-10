import { SectionHeader } from "./SectionHeader";

export function SolutionSection({ id, eyebrow, title, text, steps = [] }) {
  return (
    <section id={id} className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={eyebrow} title={title} text={text} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-lg border border-ink/10 bg-paper p-6"
            >
              <p className="text-sm font-black text-clay">
                Paso {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-xl font-black text-ink">{step.title}</h3>
              <p className="mt-3 leading-7 text-ink/70">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
