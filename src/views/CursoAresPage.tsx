import Image from "next/image";
import { Check, ChevronDown, MapPin, Quote } from "lucide-react";
import CookieSettingsButton from "../components/CookieSettingsButton";
import MetaPixel from "../components/MetaPixel";
import { EmailButton, WhatsAppButton } from "../components/curso/ReservaButtons";
import StickyReserva from "../components/curso/StickyReserva";
import VideoFacade from "../components/curso/VideoFacade";
import {
  BLOQUES,
  CONTACTO,
  CREDENCIALES,
  CURSO,
  MODALIDADES_INDIVIDUALES,
  PRECIO_DESDE,
  PREGUNTAS_GANCHO,
  PROGRAMA_COMPLETO,
  VIDEO,
} from "../lib/curso-ares";

// Landing de campaña: sin menú ni enlaces que saquen de la página.
// Las únicas salidas son WhatsApp/email (la conversión) y los textos legales (en pestaña nueva).

const eyebrow = "font-headline text-[10px] md:text-xs uppercase tracking-[0.3em] text-secondary font-bold";
const h2 = "font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-[1.02]";

const FAQ = [
  {
    q: "¿A qué hora es la sesión?",
    a: "Te damos el horario al reservar. Escríbenos por WhatsApp y te contestamos con la hora y los pasos para confirmar tu plaza.",
  },
  {
    q: "¿Dónde se hace?",
    a: `Es presencial, en ${CURSO.lugar.nombre}: ${CURSO.lugar.direccion}, ${CURSO.lugar.cp} ${CURSO.lugar.ciudad}.`,
  },
  {
    q: "¿Puedo apuntarme si aún estoy estudiando?",
    a: "Sí, si estás en el último curso de Fisioterapia. La sesión está pensada para fisioterapeutas graduados que tratan rodilla operada y para estudiantes de último curso.",
  },
  {
    q: "¿Qué es la experiencia en quirófano?",
    a: "Es la observación del abordaje quirúrgico junto al Dr. Ares. Está sujeta a la autorización del centro y al consentimiento del paciente; al reservar te explicamos cómo se organiza.",
  },
  {
    q: "¿Puedo hacer solo la parte teórica?",
    a: `Sí. La formación teórico-clínica se puede reservar por separado (${MODALIDADES_INDIVIDUALES[0].precio} €), igual que la experiencia en quirófano (${MODALIDADES_INDIVIDUALES[1].precio} €). El programa completo incluye las dos (${PROGRAMA_COMPLETO.precio} €).`,
  },
  {
    q: "¿Cómo reservo?",
    a: `Por WhatsApp al ${CONTACTO.telefonoVisible} o por email a ${CONTACTO.email}. Las plazas son limitadas y se asignan por orden de reserva.`,
  },
];

export default function CursoAresPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-white">
      <MetaPixel />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[560px] w-[560px] rounded-full bg-white/[0.045] blur-3xl"
      />

      {/* Cabecera: solo la marca, sin enlaces */}
      <header className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-6 md:px-8 md:pt-8">
        <img
          src="/assets/images/podofisio_logo.png"
          alt="Podofisio Clinic"
          width={1300}
          height={264}
          className="h-auto w-[148px] md:w-[190px]"
        />
        <span className="hidden text-right font-headline text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-400 sm:block">
          Formación profesional
        </span>
      </header>

      <main>
        {/* 1 · Portada */}
        <section className="relative">
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 md:px-8 md:pb-24 md:pt-16">
            <div>
              <p className={eyebrow}>Formación presencial · {CURSO.lugar.ciudad}</p>
              <h1 className="mt-5 font-headline text-[clamp(2rem,12vw,2.55rem)] font-extrabold leading-[0.95] tracking-tighter text-white text-glow sm:text-6xl lg:text-7xl">
                Cirugía de rodilla.
                <span className="mt-1 block text-secondary">Del quirófano a la rehabilitación.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-on-surface-variant sm:text-lg md:mt-6 md:text-xl">
                {CURSO.subtitulo} Con el Dr. Óscar Ares, traumatólogo especialista en cirugía de rodilla.
              </p>

              <dl className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-y border-white/10">
                {[
                  { k: "Fecha", v: CURSO.fecha.corta },
                  { k: "Duración", v: CURSO.duracion },
                  { k: "Lugar", v: CURSO.lugar.ciudad },
                ].map((item, i) => (
                  <div key={item.k} className={i === 0 ? "py-4 pr-2 sm:pr-3" : "px-2 py-4 sm:px-3 md:px-5"}>
                    <dt className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">{item.k}</dt>
                    <dd className="mt-1 font-headline text-[13px] font-bold text-white min-[360px]:text-[15px] sm:text-lg">{item.v}</dd>
                  </div>
                ))}
              </dl>

              <div id="cta-portada" className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton modalidad="general">Reservar plaza por WhatsApp</WhatsAppButton>
                <a
                  href="#precios"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant px-7 py-4 text-center font-headline text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-white/5"
                >
                  Ver precios <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-sm text-neutral-400">
                Desde {PRECIO_DESDE} € · Plazas limitadas, por orden de reserva.
              </p>
            </div>

            <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[94/90] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <Image
                  src="/assets/curso/dr-oscar-ares.jpg"
                  alt="El Dr. Óscar Ares, traumatólogo, explicando una maqueta de rodilla"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, 448px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">Imparte</span>
                  <span className="mt-1 block font-headline text-2xl font-extrabold tracking-tight text-white">
                    Dr. Óscar Ares
                  </span>
                  <span className="block text-sm text-white/80">Traumatología · Cirugía de rodilla</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* 2 · El gancho: la perspectiva del cirujano */}
        <section className="border-t border-white/5 bg-surface-lowest">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <h2 className={h2}>Aprende desde la perspectiva del cirujano.</h2>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 md:grid-cols-3">
              {PREGUNTAS_GANCHO.map((pregunta, i) => (
                <li key={pregunta} className="bg-surface-lowest p-6 md:p-8">
                  <span className="font-headline text-sm font-bold text-neutral-500">0{i + 1}</span>
                  <p className="mt-3 font-headline text-lg font-bold leading-snug text-white md:text-xl">{pregunta}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-on-surface-variant">
              Una experiencia de aprendizaje inmersiva, más allá de los libros y los artículos científicos.
            </p>
          </div>
        </section>

        {/* 3 · Para quién */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <p className={eyebrow}>Para quién</p>
            <h2 className={`${h2} mt-4`}>¿A quién va dirigida?</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {[
                {
                  t: "Fisioterapeutas graduados",
                  d: "Que tratan rodilla operada y quieren entender la cirugía para tomar mejores decisiones.",
                },
                {
                  t: "Estudiantes de último curso",
                  d: "De Fisioterapia, que quieren llegar a la consulta sabiendo qué se ha hecho en quirófano y qué condiciona la recuperación.",
                },
              ].map((p) => (
                <div key={p.t} className="glass-card rounded-2xl p-6 md:p-8">
                  <Check className="h-6 w-6 text-white" aria-hidden="true" />
                  <h3 className="mt-4 font-headline text-xl font-bold text-white">{p.t}</h3>
                  <p className="mt-2 leading-relaxed text-on-surface-variant">{p.d}</p>
                </div>
              ))}
            </div>
            <blockquote className="mt-10 border-l-2 border-white/30 pl-5 md:pl-8">
              <Quote className="h-6 w-6 text-neutral-600" aria-hidden="true" />
              <p className="mt-3 max-w-3xl font-headline text-xl font-bold leading-snug text-white md:text-3xl">
                «El éxito de una intervención va más allá del quirófano. Cirujano y fisioterapeuta deben trabajar en
                equipo.»
              </p>
            </blockquote>
          </div>
        </section>

        {/* 4 · Programa */}
        <section id="programa" className="border-t border-white/5 bg-surface-lowest">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <p className={eyebrow}>Programa formativo · 120 minutos</p>
            <h2 className={`${h2} mt-4`}>Lo que vas a aprender.</h2>
            <p className="mt-4 max-w-2xl text-lg font-light text-on-surface-variant">
              Cuatro bloques para conectar la decisión quirúrgica con la recuperación funcional.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {BLOQUES.map((b, i) => (
                <article
                  key={b.titulo}
                  className="rounded-2xl border border-white/5 bg-surface-low p-6 transition-colors hover:border-white/15 md:p-8"
                >
                  <span className="font-headline text-4xl font-extrabold tracking-tighter text-neutral-600 md:text-5xl">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-headline text-xl font-bold text-white md:text-2xl">{b.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-on-surface-variant">{b.texto}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2 md:gap-14">
              <div>
                <h3 className="font-headline text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                  De la teoría a tu próxima consulta.
                </h3>
                <p className="mt-3 leading-relaxed text-on-surface-variant">
                  Aprende a adaptar la rehabilitación a la técnica realizada y a las indicaciones del equipo quirúrgico.
                  Comprende qué se ha reparado y qué condiciona la recuperación.
                </p>
              </div>
              <div>
                <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-neutral-400">
                  La sesión incluye
                </h3>
                <ul className="mt-4 space-y-3">
                  {["Formación teórico-clínica", "Discusión de casos", "Turno de preguntas"].map((x) => (
                    <li key={x} className="flex items-center gap-3 text-white">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-background">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5 · El doctor */}
        <section>
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 md:grid-cols-2 md:gap-14 md:px-8 md:py-24">
            <div>
              <p className={eyebrow}>Imparte</p>
              <div className="mt-4 flex items-center gap-4">
                <Image
                  src="/assets/curso/dr-oscar-ares.jpg"
                  alt="Dr. Óscar Ares"
                  width={72}
                  height={72}
                  className="h-16 w-16 shrink-0 rounded-full border border-white/15 object-cover object-top md:h-[72px] md:w-[72px]"
                />
                <h2 className={h2}>Dr. Óscar Ares</h2>
              </div>
              <p className="mt-5 text-lg font-light leading-relaxed text-on-surface-variant">
                Traumatólogo especialista en cirugía de rodilla, cirugía protésica robótica y medicina regenerativa.
              </p>
              <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {CREDENCIALES.map((c) => (
                  <div key={c.dato} className="grid grid-cols-[minmax(0,9.5rem)_1fr] items-baseline gap-4 py-4">
                    <dt className="font-headline text-lg font-extrabold tracking-tight text-white">{c.dato}</dt>
                    <dd className="text-sm leading-relaxed text-on-surface-variant">{c.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="md:pt-10">
              <VideoFacade id={VIDEO.id} title={VIDEO.titulo} poster={VIDEO.poster} />
            </div>
          </div>
        </section>

        {/* 6 · Precios: en claro, como la pieza impresa del curso */}
        <section id="precios" className="scroll-mt-4 bg-white text-[#0e0e0e]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <p className="font-headline text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-500 md:text-xs">
              Inscripción · {CURSO.edicion}
            </p>
            <h2 className="mt-4 font-headline text-3xl font-extrabold leading-[1.02] tracking-tighter sm:text-4xl md:text-5xl">
              De la clínica al quirófano.
            </h2>
            <p className="mt-3 text-lg text-neutral-600">{CURSO.fecha.larga} · Formación teórico-clínica</p>

            <div className="mt-10 grid gap-6 md:grid-cols-[1.05fr_1fr] md:gap-10">
              {/* Programa completo */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#0e0e0e] p-7 text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] md:p-9">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                    {PROGRAMA_COMPLETO.nombre}
                  </p>
                  <p className="mt-3 font-headline text-6xl font-extrabold tracking-tighter md:text-7xl">
                    {PROGRAMA_COMPLETO.precio} €
                  </p>
                  <p className="mt-3 font-headline text-xl font-bold">{PROGRAMA_COMPLETO.detalle}</p>
                  <p className="mt-1 text-sm text-neutral-400">{PROGRAMA_COMPLETO.nota}</p>
                </div>
                <WhatsAppButton modalidad="completo" className="mt-8 w-full">
                  Reservar programa completo
                </WhatsAppButton>
              </div>

              {/* Modalidades individuales */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Modalidades individuales</p>
                <ul className="mt-3 divide-y divide-neutral-200 border-y border-neutral-200">
                  {MODALIDADES_INDIVIDUALES.map((m, i) => (
                    <li key={m.id} className="py-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="font-headline text-sm font-bold text-neutral-400">0{i + 1}</span>
                          <h3 className="font-headline text-lg font-bold md:text-xl">{m.nombre}</h3>
                        </div>
                        <span className="shrink-0 font-headline text-2xl font-extrabold tracking-tight">
                          {m.precio} €
                        </span>
                      </div>
                      <p className="mt-1 pl-8 text-sm text-neutral-600">{m.detalle}</p>
                      {m.nota && <p className="mt-1 pl-8 text-xs text-neutral-500">{m.nota}</p>}
                      <div className="mt-4 pl-8">
                        <WhatsAppButton modalidad={m.id} variant="dark" className="px-5 py-3 text-[11px]">
                          Reservar esta modalidad
                        </WhatsAppButton>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-headline text-2xl font-extrabold tracking-tight">Plazas limitadas.</p>
                <p className="mt-1 text-sm text-neutral-600">Inscripciones por orden de reserva y disponibilidad.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7 · Preguntas */}
        <section>
          <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
            <p className={eyebrow}>Preguntas frecuentes</p>
            <h2 className={`${h2} mt-4`}>Antes de reservar.</h2>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-lg font-bold text-white [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-neutral-400 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 leading-relaxed text-on-surface-variant">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8 · Reserva */}
        <section id="reserva" className="border-t border-white/5 bg-surface-lowest">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8 md:py-24">
            <h2 className="font-headline text-4xl font-extrabold tracking-tighter text-white text-glow md:text-6xl">
              Reserva tu plaza.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg font-light leading-relaxed text-on-surface-variant">
              Escríbenos y te damos el horario y los pasos para reservar. Plazas limitadas, por orden de reserva.
            </p>
            <div className="mx-auto mt-8 flex max-w-xl flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton modalidad="general">WhatsApp {CONTACTO.telefonoVisible}</WhatsAppButton>
              <EmailButton>Escribir un email</EmailButton>
            </div>
            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-neutral-400">
              <MapPin className="-mt-0.5 mr-1.5 inline h-4 w-4" aria-hidden="true" />
              {CURSO.lugar.nombre} · {CURSO.lugar.direccion} · {CURSO.lugar.cp} {CURSO.lugar.ciudad}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Podofisio Clinic · PODOFISIO TERRASSA S.L.</p>
          <nav aria-label="Textos legales" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/aviso-legal" target="_blank" rel="noopener" className="hover:text-white">
              Aviso legal
            </a>
            <a href="/politica-de-privacidad" target="_blank" rel="noopener" className="hover:text-white">
              Privacidad
            </a>
            <a href="/politica-de-cookies" target="_blank" rel="noopener" className="hover:text-white">
              Cookies
            </a>
            <CookieSettingsButton className="hover:text-white" />
          </nav>
        </div>
      </footer>

      <StickyReserva />
    </div>
  );
}
