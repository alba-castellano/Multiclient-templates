import { SectionHeader } from "./SectionHeader";

export function ProblemSection({ id, eyebrow, title, text, bullets = [] }) {
  return (
    <section id={id} className="bg-paper px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <SectionHeader eyebrow={eyebrow} title={title} text={text} />
        <div className="grid gap-4">
          {bullets.map((bullet, index) => (
            <div
              key={bullet}
              className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-skyglass text-sm font-black text-ink">
                {String(index + 1).padStart(2, "0")}
              </div>
              <p className="text-lg font-semibold leading-7 text-ink">
                {bullet}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
