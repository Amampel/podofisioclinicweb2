"use client";
import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

// Portada propia del vídeo: YouTube (y sus cookies) solo se carga cuando el visitante pulsa
// reproducir, que es su consentimiento para ese contenido. Además no pesa en la carga inicial.
export default function VideoFacade({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-surface-lowest shadow-2xl">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`Reproducir vídeo: ${title}`}
          >
            <Image
              src={poster}
              alt=""
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/5" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-background shadow-[0_0_40px_rgba(255,255,255,0.35)] transition-transform group-hover:scale-110 md:h-20 md:w-20">
              <Play className="ml-1 h-7 w-7 fill-current md:h-8 md:w-8" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-neutral-500">
        Vídeo del canal del Dr. Ares. Al reproducirlo se carga desde YouTube (Google), que puede instalar cookies.
      </p>
    </div>
  );
}
