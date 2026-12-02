// Landing de campaña del curso del Dr. Ares: /curso-cirugia-rodilla
// Todo lo que puede cambiar (fecha, precios, mensajes de WhatsApp) está aquí.
// Fuente: PDF «Podofisio_Dr_Ares_CURSO.pdf» y la imagen «precios curso ares.jpeg» (correo del 1-dic-2026).
// El cliente pidió NO publicar la hora: que la pregunten por WhatsApp.

export const CURSO_PATH = "/curso-cirugia-rodilla";

export const CURSO = {
  titulo: "Cirugía de rodilla. Del quirófano a la rehabilitación.",
  subtitulo: "Adapta la rehabilitación a lo que realmente se hizo en quirófano.",
  edicion: "Primera edición",
  duracion: "2 horas",
  formato: "Sesión teórico-clínica",
  // La imagen de precios decía «viernes 4 de diciembre de 2026» y el PDF «22 de enero de 2027»:
  // confirmada la de enero (Adrià, 2-dic-2026). Para cambiarla basta con tocar este bloque.
  fecha: {
    iso: "2027-01-22",
    larga: "Viernes 22 de enero de 2027",
    corta: "22 ene 2027",
    enMensaje: "22 de enero",
  },
  lugar: {
    nombre: "Podofisio Clinic",
    direccion: "Plaça Mossèn Jacint Verdaguer, 1",
    cp: "08221",
    ciudad: "Terrassa",
  },
};

export const CONTACTO = {
  whatsapp: "34624578754",
  telefonoVisible: "624 578 754",
  email: "podofisioclinic@gmail.com",
};

export type ModalidadId = "general" | "completo" | "teorica" | "quirofano";

export type Modalidad = {
  id: Exclude<ModalidadId, "general">;
  nombre: string;
  precio: number;
  detalle: string;
  nota?: string;
};

export const PROGRAMA_COMPLETO: Modalidad = {
  id: "completo",
  nombre: "Programa completo",
  precio: 600,
  detalle: "Teoría + experiencia en quirófano",
  nota: "Dos experiencias. Una visión clínica más completa.",
};

export const MODALIDADES_INDIVIDUALES: Modalidad[] = [
  {
    id: "teorica",
    nombre: "Formación teórico-clínica",
    precio: 150,
    detalle: "2 horas · Casos clínicos, vídeos y claves de recuperación.",
  },
  {
    id: "quirofano",
    nombre: "Experiencia en quirófano",
    precio: 450,
    detalle: "Observación del abordaje quirúrgico junto al Dr. Ares.",
    nota: "Sujeta a autorización del centro y consentimiento del paciente.",
  },
];

export const PRECIO_DESDE = Math.min(...MODALIDADES_INDIVIDUALES.map((m) => m.precio));

const MENSAJES: Record<ModalidadId, string> = {
  general: `Hola, me interesa la formación del Dr. Ares «Cirugía de rodilla. Del quirófano a la rehabilitación» del ${CURSO.fecha.enMensaje}. ¿Me podéis dar el horario y cómo reservo plaza?`,
  completo: `Hola, quiero reservar plaza en el programa completo con el Dr. Ares (teoría + quirófano, 600 €). ¿Me podéis dar el horario y cómo reservo?`,
  teorica: `Hola, quiero reservar plaza en la formación teórico-clínica con el Dr. Ares del ${CURSO.fecha.enMensaje} (150 €). ¿Me podéis dar el horario y cómo reservo?`,
  quirofano: `Hola, me interesa la experiencia en quirófano con el Dr. Ares (450 €). ¿Me podéis explicar cómo funciona y cómo reservo?`,
};

export function whatsappUrl(modalidad: ModalidadId = "general") {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(MENSAJES[modalidad])}`;
}

export function emailUrl() {
  const asunto = "Reserva formación Dr. Ares: cirugía de rodilla";
  const cuerpo = `Hola,\n\nme interesa la formación del Dr. Ares del ${CURSO.fecha.enMensaje}. ¿Me podéis dar el horario y cómo reservo plaza?\n\nNombre:\nTeléfono:\nModalidad (teórico-clínica / quirófano / programa completo):\n`;
  return `mailto:${CONTACTO.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}

export function valorDe(modalidad: ModalidadId): number | undefined {
  if (modalidad === "completo") return PROGRAMA_COMPLETO.precio;
  return MODALIDADES_INDIVIDUALES.find((m) => m.id === modalidad)?.precio;
}

export const BLOQUES = [
  {
    titulo: "Cirugía meniscal",
    texto:
      "Meniscectomía, sutura y reparación de raíz. Indicaciones, preservación meniscal y diferencias en movilidad, apoyo y progresión de cargas.",
  },
  {
    titulo: "Reconstrucción del LCA",
    texto:
      "Elección del injerto, fijación y lesiones asociadas. Protección tisular, recuperación de la extensión, fuerza y retorno a la actividad.",
  },
  {
    titulo: "Cirugía protésica",
    texto:
      "Prótesis parcial y total, alineación y asistencia robótica. Cartílago, eje mecánico y repercusiones sobre movilidad, marcha y autonomía.",
  },
  {
    titulo: "Casos clínicos",
    texto:
      "Interpretación del informe quirúrgico, objetivos de rehabilitación, criterios de progresión, signos de alarma y comunicación con el cirujano.",
  },
];

export const PREGUNTAS_GANCHO = [
  "¿Tratas igual una meniscectomía que una sutura meniscal?",
  "¿Te surgen dudas sobre la técnica quirúrgica y cómo adaptar la rehabilitación tras una intervención?",
  "¿Te gustaría ver cómo se reconstruye un ligamento en quirófano? Esta sesión es el primer paso.",
];

export const CREDENCIALES = [
  { dato: "+20 años", texto: "de experiencia en traumatología y cirugía ortopédica" },
  { dato: "Cum Laude", texto: "Doctor en Medicina" },
  { dato: "Clínic · El Pilar", texto: "Hospital Clínic–Universitat de Barcelona y Hospital El Pilar" },
  { dato: "LCA y menisco", texto: "Acreditación europea en cirugía de LCA y menisco" },
  { dato: "+80", texto: "publicaciones indexadas" },
];

export const VIDEO = {
  id: "WsWYeEK7ZhM",
  titulo: "Reconstrucción del ligamento cruzado anterior con cuadríceps · Dr. Óscar Ares",
  poster: "/assets/curso/video-lca-dr-ares.jpg",
};
