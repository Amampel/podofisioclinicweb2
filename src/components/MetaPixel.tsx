"use client";
import { useEffect } from "react";
import { useConsent } from "../lib/consent";
import { CONTENIDO_CURSO, captureUtm } from "../lib/tracking";

// Píxel de Meta para las landings de campaña.
// No carga nada si falta NEXT_PUBLIC_META_PIXEL_ID (p. ej. en local) o si el visitante
// no ha aceptado la categoría "Publicidad" del aviso de cookies.
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

let pageTracked = false;

function loadPixel(id: string) {
  if (typeof window.fbq === "function") return;
  // Código base oficial de Meta, sin el <noscript> (que se cargaría sin consentimiento).
  const fbq = function (...args: unknown[]) {
    const self = fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
    if (self.callMethod) self.callMethod(...args);
    else self.queue.push(args);
  } as unknown as NonNullable<Window["fbq"]> & {
    push: unknown;
    loaded: boolean;
    version: string;
    queue: unknown[];
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  window.fbq("init", id);
}

export default function MetaPixel() {
  const consent = useConsent();
  const allowed = Boolean(PIXEL_ID && consent?.publicidad);

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    if (!allowed || !PIXEL_ID) {
      // Si retira el consentimiento después de haberlo dado, Meta deja de recibir datos.
      if (consent && !consent.publicidad && typeof window.fbq === "function") {
        window.fbq("consent", "revoke");
      }
      return;
    }
    loadPixel(PIXEL_ID);
    window.fbq?.("consent", "grant");
    if (pageTracked) return;
    pageTracked = true;
    const utm = captureUtm();
    window.fbq?.("track", "PageView");
    window.fbq?.("track", "ViewContent", { ...CONTENIDO_CURSO, ...utm });
  }, [allowed, consent]);

  return null;
}
