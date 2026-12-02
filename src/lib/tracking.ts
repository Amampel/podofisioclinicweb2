"use client";
import { track } from "@vercel/analytics";
import { type ModalidadId, valorDe } from "./curso-ares";

// Medición de las landings de campaña.
// - UTM: se guardan al entrar (sessionStorage) y acompañan a cada evento.
// - Meta: solo si el píxel está cargado, es decir, con ID configurado y consentimiento de "publicidad".
// - Vercel Analytics: sin cookies; recibe el mismo evento para verlo junto a las visitas.

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };
    _fbq?: unknown;
  }
}

const UTM_KEY = "podofisio-utm";
const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type Utm = Partial<Record<(typeof UTM_PARAMS)[number], string>>;

export function captureUtm(): Utm {
  const fromUrl: Utm = {};
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of UTM_PARAMS) {
      const value = params.get(key);
      if (value) fromUrl[key] = value.slice(0, 120);
    }
    if (Object.keys(fromUrl).length > 0) {
      window.sessionStorage.setItem(UTM_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
  } catch {
    // Sin almacenamiento: se usan solo los de la URL.
  }
  return readUtm();
}

export function readUtm(): Utm {
  try {
    const raw = window.sessionStorage.getItem(UTM_KEY);
    return raw ? (JSON.parse(raw) as Utm) : {};
  } catch {
    return {};
  }
}

export const CONTENIDO_CURSO = {
  content_name: "Curso cirugía de rodilla · Dr. Ares",
  content_category: "formacion",
};

export function trackContacto(canal: "whatsapp" | "email", modalidad: ModalidadId) {
  const utm = readUtm();
  const value = valorDe(modalidad);

  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", {
      ...CONTENIDO_CURSO,
      canal,
      modalidad,
      ...(value ? { value, currency: "EUR" } : {}),
      ...utm,
    });
  }

  try {
    track("curso_ares_contacto", {
      canal,
      modalidad,
      utm_source: utm.utm_source ?? null,
      utm_campaign: utm.utm_campaign ?? null,
      utm_content: utm.utm_content ?? null,
    });
  } catch {
    // La analítica nunca debe impedir abrir WhatsApp.
  }
}
