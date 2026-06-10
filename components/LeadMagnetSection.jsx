import { LeadCaptureForm } from "./LeadCaptureForm";
import { SectionHeader } from "./SectionHeader";

export function LeadMagnetSection({
  id,
  eyebrow,
  title,
  text,
  form,
  bullets = []
}) {
  return (
    <section id={id} className="bg-skyglass px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <SectionHeader eyebrow={eyebrow} title={title} text={text} />
          <ul className="mt-8 grid gap-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-base font-semibold text-ink">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss text-xs text-white">
                  +
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg bg-white p-5 shadow-soft sm:p-7">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-clay">
            Lead capture
          </p>
          <LeadCaptureForm {...form} />
          <p className="mt-5 text-sm leading-6 text-ink/60">
            Cambia este formulario cuando quieras conectarlo con tu email,
            CRM o automatizacion.
          </p>
        </div>
      </div>
    </section>
  );
}
