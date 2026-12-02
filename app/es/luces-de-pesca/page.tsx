import { FishingClip } from "@/components/FishingClip";
import { operationClips } from "@/lib/fishingMedia";
import Link from "next/link";
import { fishingLights, fishingPath } from "@/lib/fishingLights";
import { siteConfig } from "@/lib/site";
import QuoteForm from "./quote-form";

const title = "Luces LED para la pesca nocturna | LANHE";
const description = "Compare lámparas sumergibles de 400 y 600 W y el proyector de cubierta de 1300 W. Consulte tensión, montaje y opciones para su embarcación.";
export const metadata = {title: {absolute: title}, description, alternates:{canonical:fishingPath},openGraph:{title,description,url:fishingPath,locale:"es_LA",images:["/pesca/cardumen.webp"]},twitter:{title,description,images:["/pesca/cardumen.webp"]}};

export default function FishingPage(){
 return <main>
  <section className="pesca-hero"><div className="pesca-wrap"><p className="kicker">LANHE / Iluminación pesquera</p><h1>Luces LED para la pesca nocturna</h1><p>Ilumine el agua desde cubierta o sumerja la lámpara junto a su embarcación. Compare el montaje, la potencia y la alimentación de cada modelo.</p><a className="pesca-button" href="#modelos">Comparar modelos</a></div></section>
  <section className="pesca-wrap pesca-block" id="modelos"><p className="kicker">Catálogo de productos</p><h2>Encuentre su luz de pesca</h2><div className="pesca-grid">{fishingLights.map(p=><Link className="pesca-card" key={p.slug} href={fishingPath+"/"+p.slug}><div className="pesca-photo"><img alt={p.name} src={"/pesca/"+p.photo+".webp"}/></div><div className="pesca-caption"><p className="kicker">{p.family}</p><h3>{p.name}</h3><p>{p.voltage} · {p.rating}</p><span>Ver ficha técnica</span></div></Link>)}</div><a className="pesca-text" href="/pesca/catalogo-lanhe-en.pdf" download>Descargar catálogo técnico (PDF en inglés)</a></section>
  <section className="pesca-band"><div className="pesca-wrap pesca-split"><div><p className="kicker">Guía de selección</p><h2>¿Bajo el agua o desde cubierta?</h2></div><div><h3>Luz sumergible</h3><p>Para colocar la fuente de luz bajo la superficie, elija una versión compatible con la alimentación de a bordo. Consulte la profundidad admisible y la longitud de cable antes de pedirla.</p><h3>Proyector de cubierta</h3><p>Para dirigir el haz desde la borda, revise el espacio para el soporte, el ángulo de montaje y la tensión de la embarcación.</p></div></div></section>
  <section className="pesca-wrap pesca-block"><div className="pesca-split taller"><img src="/pesca/taller.webp" alt="Luminarias circulares sobre la mesa de montaje" loading="lazy"/><div><p className="kicker">Producción y embalaje</p><h2>Del montaje al embalaje</h2><p>Vista del montaje de luminarias circulares y del embalaje para transporte. Para pedidos de distribución, consulte las opciones de presentación, marca propia y muestras del modelo elegido.</p></div></div><div className="pesca-grid clips">{["Unidades embaladas","Cajas paletizadas","Embalaje individual"].map((s,i)=><figure key={s}><video controls playsInline muted preload="none" poster={"/pesca/video-"+(i+1)+".jpg"} aria-label={s} src={"/pesca/video-"+(i+1)+".mp4"}/><figcaption>{s}</figcaption></figure>)}</div></section>
  <section className="pesca-wrap pesca-block" id="videos"><h2>Pesca nocturna a bordo</h2><p>Imágenes de jornadas de pesca con iluminación junto al casco y durante la recogida de las redes.</p><div className="pesca-sea-clips">{operationClips.map(clip => <FishingClip key={clip.file} clip={clip}/>)}</div></section>
  <section id="contacto" className="pesca-band"><div className="pesca-wrap pesca-split"><div><p className="kicker">Contacto comercial</p><h2>Solicite una cotización</h2><p>Indique el modelo, la cantidad y el destino para consultar el precio y el transporte con Sara.</p><a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a></div><QuoteForm/></div></section>
 </main>
}
