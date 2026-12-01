"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions";

const initialState: SubscribeState = { ok: false, message: "" };

export default function SubscribeForm() {
  const [state, formAction, pending] = useActionState(subscribe, initialState);

  return (
    <form action={formAction} className="mx-auto w-full max-w-xl" noValidate>
      <label htmlFor="email" className="sr-only">
        Correo electrónico
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="tucorreo@ejemplo.com"
          autoComplete="email"
          className="w-full flex-1 rounded-full border border-black/10 bg-white px-5 py-3 text-base shadow-sm"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-brasa px-6 py-3 font-semibold text-white transition hover:bg-brasa/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Suscribirme"}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-6 text-sm ${state.ok ? "text-hoja" : "text-brasa"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
