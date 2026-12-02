import { FishingProductMedia } from "@/components/FishingProductMedia";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fishingLights, fishingPath, fishingQuote } from "@/lib/fishingLights";
type Props = {params: Promise<{modelo:string}>};
export const dynamicParams = false;
export function generateStaticParams(){return fishingLights.map(p=>({modelo:p.slug}));}
async function product({params}:Props){const {modelo}=await params;return fishingLights.find(p=>p.slug===modelo) || notFound();}
export async function generateMetadata(props:Props){const p=await product(props);const url=fishingPath+"/"+p.slug;const title=p.name+" para pesca | LANHE";const images=["/pesca/"+p.photo+".webp"];return {title:{absolute:title},description:p.description,alternates:{canonical:url},openGraph:{title,description:p.description,url,images,locale:"es_LA"},twitter:{title,description:p.description,images}};}
export default async function ProductPage(props:Props){
 const p=await product(props);
 return <main className="pesca-wrap pesca-block"><Link className="pesca-text" href={fishingPath+"#modelos"}>Volver a los modelos</Link><div className="pesca-split detail"><div className="pesca-photo"><img src={"/pesca/"+p.photo+".webp"} alt={p.name}/></div><div><p className="kicker">{p.family}</p><h1>{p.name}</h1><p>{p.description}</p><a className="pesca-button" href={fishingQuote(p.name)}>Cotizar este modelo</a></div></div><h2>Ficha técnica</h2><dl>{[["Potencia",p.power],["Tensión de entrada",p.voltage],["Protección de la luminaria",p.rating],...p.specs].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><FishingProductMedia slug={p.slug}/><h3>Antes de hacer su pedido</h3><p>{p.selection}</p><a className="pesca-text" href="/pesca/catalogo-lanhe-en.pdf" download>Descargar catálogo (PDF en inglés)</a></main>
}
