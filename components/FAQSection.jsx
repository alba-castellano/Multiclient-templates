import { SectionHeader } from "./SectionHeader";

export function FAQSection({ id, eyebrow, title, items = [] }) {
  return (
    <section id={id} className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeader eyebrow={eyebrow} title={title} align="center" />
        <div className="mt-10 divide-y divide-ink/10 rounded-lg border border-ink/10">
          {items.map((item) => (
            <details key={item.question} className="group p-5 open:bg-paper">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-black text-ink">
                {item.question}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-skyglass text-xl leading-none text-ink transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-7 text-ink/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
