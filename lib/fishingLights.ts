import { siteConfig } from "./site";

export const fishingPath = "/es/luces-de-pesca";
export const fishingLights = [
  {
    slug: "sumergible-400w", name: "Lámpara sumergible de 400 W", family: "Sumergible",
    photo: "sumergible-400", power: "400 W", voltage: "12 V o 24 V", rating: "IP68",
    description: "Lámpara tubular con cuerpo de aluminio y punto de suspensión superior para colocarla bajo la superficie durante la pesca nocturna.",
    specs: [["Modelo", "LH-FL-400W"], ["Montaje", "Suspendida por una línea de soporte"], ["Luz", "Blanca o blanca cálida"], ["Alimentación", "Fuente externa acorde con la versión"]],
    selection: "Indique la tensión disponible a bordo, la profundidad de trabajo y la longitud de cable que necesita. Confirmaremos la versión y los accesorios."
  },
  {
    slug: "sumergible-600w", name: "Lámpara sumergible de 600 W", family: "Sumergible",
    photo: "sumergible-600", power: "600 W", voltage: "12 V CC o 24 V CC", rating: "IP68",
    description: "Luminaria de inmersión con placas LED distribuidas alrededor del cuerpo tubular, cable con pinzas y punto superior para la línea de soporte.",
    specs: [["Construcción", "Cuerpo de aleación de aluminio"], ["Colocación", "Sumergible, de hundimiento propio"], ["Luz", "Verde, blanca o blanca cálida"], ["Conexión", "Cable con pinzas de batería"]],
    selection: "Para elegir la versión, indique la salida de corriente continua de su embarcación, el color deseado y la longitud de cable hasta el punto de trabajo."
  },
  {
    slug: "proyector-cob-1300w", name: "Proyector COB de 1300 W", family: "Para cubierta",
    photo: "cubierta-1300", power: "1300 W ±5 %", voltage: "180–277 V CA", rating: "IP67",
    description: "Proyector orientable para iluminar el agua desde la embarcación. Su soporte de acero inoxidable permite ajustar la dirección del haz desde un punto fijo.",
    specs: [["Flujo luminoso nominal", "150 000 lm"], ["Ángulo de apertura", "120°"], ["Frecuencia", "50/60 Hz"], ["Peso neto", "6,5 kg"], ["Dimensiones", "Ø 268 × 285 × 170 mm"], ["Soporte", "Acero inoxidable 304 de 3 mm"]],
    selection: "Indique la tensión de red a bordo, la posición prevista del soporte y el número de proyectores. Este modelo se instala sobre el agua."
  }
];
export function fishingQuote(name: string) {
  return siteConfig.whatsappUrl + "?text=" + encodeURIComponent("Hola, Sara. Me interesa " + name + ". ¿Podría enviarme una cotización?");
}
