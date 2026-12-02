export type FishingClip = { file: string; caption: string };
type GalleryPhoto = { file: string; caption: string };
type ModelMedia = { englishName: string; summary: string; clip: FishingClip; gallery: GalleryPhoto[] };

export const modelMedia: Record<string, ModelMedia> = {
  "sumergible-400w": {
    englishName: "400 W submersible COB light",
    summary: "A tubular lamp with a top suspension loop for fishing below the surface. Choose a 12 V or 24 V version.",
    clip: {file: "tubular-cob", caption: "Demostración de la serie tubular COB"},
    gallery: [
      {file: "cob-detalles", caption: "Detalles del cuerpo tubular y de la conexión"},
      {file: "cob-familia", caption: "Formatos de la serie tubular COB"},
      {file: "cob-barco", caption: "Ilustración de uso desde una embarcación"},
      {file: "cob-submarino", caption: "Ilustración de la familia de luces sumergibles"}
    ]
  },
  "sumergible-600w": {
    englishName: "600 W submersible LED light",
    summary: "LED boards surround the body of this self-sinking light. The cable connects to a compatible DC supply with battery clips.",
    clip: {file: "tubular-led", caption: "Vista del cuerpo, las placas LED y la conexión de la serie"},
    gallery: [
      {file: "led-cable", caption: "Cable de alimentación y pinzas"},
      {file: "led-verde", caption: "Lámpara tubular con luz verde"},
      {file: "led-inmersion", caption: "Ilustración de la colocación bajo el agua"}
    ]
  },
  "proyector-cob-1300w": {
    englishName: "1300 W COB deck projector",
    summary: "An adjustable stainless steel bracket directs the 120° beam from the boat toward the water. Input: 180–277 V AC.",
    clip: {file: "video-4", caption: "Encendido de luminarias en el taller"},
    gallery: [
      {file: "soporte", caption: "Vista lateral del soporte orientable"},
      {file: "ventilador", caption: "Vista posterior del sistema de ventilación"},
      {file: "proyector-taller", caption: "Detalle de un proyector de la serie en el taller"},
      {file: "taller-general", caption: "Mesa de montaje de luminarias circulares"}
    ]
  }
};

export const operationClips: FishingClip[] = [
  {file:"pesca-nocturna",caption:"Cardumen junto a la embarcación"},
  {file:"a-bordo",caption:"Trabajo en cubierta durante la noche"},
  {file:"recogida-red",caption:"Recogida de la red"},
  {file:"cardumen-nocturno",caption:"El agua iluminada junto al casco"}
];
