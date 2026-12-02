"use client";
import { useEffect, useState } from "react";
import { CURSO, PRECIO_DESDE } from "../../lib/curso-ares";
import { WhatsAppButton } from "./ReservaButtons";
import { cn } from "../../lib/utils";

// Barra fija de reserva: aparece cuando el botón principal de la portada sale de la pantalla
// y se esconde al llegar a la sección final de reserva (allí ya están los botones).
export default function StickyReserva() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("cta-portada");
    const final = document.getElementById("reserva");
    if (!hero || !("IntersectionObserver" in window)) return;
    let heroVisible = true;
    let finalVisible = false;
    const update = () => setVisible(!heroVisible && !finalVisible);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        if (e.target === final) finalVisible = e.isIntersecting;
      }
      update();
    });
    io.observe(hero);
    if (final) io.observe(final);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/90 backdrop-blur-xl transition-transform duration-300",
        "pb-[env(safe-area-inset-bottom)]",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="min-w-0">
          <p className="truncate font-headline text-sm font-bold text-white">Curso con el Dr. Ares</p>
          <p className="truncate text-xs text-neutral-400">
            {CURSO.fecha.corta} · desde {PRECIO_DESDE} €
          </p>
        </div>
        <WhatsAppButton className="shrink-0 px-5 py-3 text-[11px]" modalidad="general">
          Reservar
        </WhatsAppButton>
      </div>
    </div>
  );
}
