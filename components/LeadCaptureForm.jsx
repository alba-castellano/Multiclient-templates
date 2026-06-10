"use client";

import { useState } from "react";

export function LeadCaptureForm({
  placeholder = "Tu email",
  buttonLabel = "Enviar",
  successMessage = "Listo. Hemos recibido tu email."
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();
    console.info("Lead capture placeholder:", { email });
    setStatus("success");
    setEmail("");
  }

  return (
    <form
      className="flex w-full flex-col gap-3 rounded-lg border border-ink/10 bg-white p-3 shadow-soft sm:flex-row sm:flex-wrap"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor="lead-email">
        Email
      </label>
      <input
        id="lead-email"
        type="email"
        required
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setStatus("idle");
        }}
        placeholder={placeholder}
        className="min-h-12 flex-1 rounded-md border border-ink/10 bg-paper px-4 text-base text-ink outline-none transition focus:border-clay focus:ring-4 focus:ring-clay/15"
      />
      <button
        type="submit"
        className="min-h-12 rounded-md bg-ink px-5 text-sm font-bold text-white transition hover:bg-clay focus:outline-none focus:ring-4 focus:ring-clay/25"
      >
        {buttonLabel}
      </button>
      <p className="sr-only" aria-live="polite">
        {status === "success" ? successMessage : ""}
      </p>
      {status === "success" ? (
        <p className="text-sm font-medium text-moss sm:basis-full">
          {successMessage}
        </p>
      ) : null}
    </form>
  );
}
