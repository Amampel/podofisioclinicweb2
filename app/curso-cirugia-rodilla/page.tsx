import type { Metadata } from "next";
import CursoAresPage from "@/src/views/CursoAresPage";
import {
  CONTACTO,
  CURSO,
  CURSO_PATH,
  MODALIDADES_INDIVIDUALES,
  PROGRAMA_COMPLETO,
} from "@/src/lib/curso-ares";

const title = "Curso de cirugía de rodilla para fisioterapeutas con el Dr. Ares";
const description = `Formación presencial en Terrassa: cirugía meniscal, LCA y prótesis robótica explicadas por el traumatólogo Dr. Óscar Ares para adaptar la rehabilitación. ${CURSO.fecha.larga}. Plazas limitadas.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: CURSO_PATH },
  openGraph: {
    title: `${title} | Podofisio Clinic`,
    description,
    url: `https://www.podofisioclinic.com${CURSO_PATH}`,
    siteName: "Podofisio Clinic",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "https://www.podofisioclinic.com/assets/curso/dr-oscar-ares.jpg",
        width: 940,
        height: 900,
        alt: "Dr. Óscar Ares, traumatólogo especialista en cirugía de rodilla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.podofisioclinic.com/assets/curso/dr-oscar-ares.jpg"],
  },
};

const ofertas = [PROGRAMA_COMPLETO, ...MODALIDADES_INDIVIDUALES];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  name: CURSO.titulo,
  description,
  startDate: CURSO.fecha.iso,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  inLanguage: "es",
  educationalLevel: "Profesional",
  audience: {
    "@type": "Audience",
    audienceType: "Fisioterapeutas graduados y estudiantes de último curso de Fisioterapia",
  },
  location: {
    "@type": "Place",
    name: CURSO.lugar.nombre,
    address: {
      "@type": "PostalAddress",
      streetAddress: CURSO.lugar.direccion,
      postalCode: CURSO.lugar.cp,
      addressLocality: CURSO.lugar.ciudad,
      addressRegion: "Barcelona",
      addressCountry: "ES",
    },
  },
  image: ["https://www.podofisioclinic.com/assets/curso/dr-oscar-ares.jpg"],
  performer: { "@type": "Person", name: "Dr. Óscar Ares", jobTitle: "Traumatólogo" },
  organizer: {
    "@type": "Organization",
    name: "Podofisio Clinic",
    url: "https://www.podofisioclinic.com",
    telephone: `+${CONTACTO.whatsapp}`,
    email: CONTACTO.email,
  },
  offers: ofertas.map((o) => ({
    "@type": "Offer",
    name: o.nombre,
    price: o.precio,
    priceCurrency: "EUR",
    availability: "https://schema.org/LimitedAvailability",
    url: `https://www.podofisioclinic.com${CURSO_PATH}`,
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CursoAresPage />
    </>
  );
}
