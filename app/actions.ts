"use server";

import { supabase } from "@/lib/supabase";

export type SubscribeState = { ok: boolean; message: string };

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * Server Action: guarda un correo en la tabla `subscribers`.
 * Es la operación de ESCRITURA del proyecto y está permitida únicamente
 * por la política RLS "Cualquiera puede suscribirse" (solo INSERT).
 */
export async function subscribe(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  if (!EMAIL_RE.test(email)) {
    return { ok: false, message: "Escribe un correo válido." };
  }

  const { error } = await supabase.from("subscribers").insert({ email });

  if (error) {
    // 23505 = unique_violation: el correo ya estaba registrado
    if (error.code === "23505") {
      return { ok: true, message: "¡Ya estabas suscrito! Gracias por seguirnos." };
    }
    return {
      ok: false,
      message: "No pudimos guardar tu correo. Inténtalo de nuevo en un momento.",
    };
  }

  return { ok: true, message: "¡Listo! Te avisaremos cuando publiquemos nuevas recetas." };
}
