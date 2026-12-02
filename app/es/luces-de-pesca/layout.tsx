import Link from "next/link";
import { fishingPath } from "@/lib/fishingLights";
import { siteConfig } from "@/lib/site";
import "./pesca.css";

export default function FishingLayout({children}: {children: React.ReactNode}) {
 return <div className="pesca" lang="es">
   <header className="pesca-nav"><div className="pesca-wrap"><Link className="pesca-brand" href="/" aria-label="LANHE, inicio del sitio">LANHE<span>®</span></Link><nav aria-label="Navegación de pesca"><Link href={fishingPath}>Luces de pesca</Link><Link href={fishingPath+"#modelos"}>Modelos</Link><Link href={fishingPath+"#contacto"}>Contacto</Link></nav></div></header>
   {children}
   <footer><div className="pesca-wrap"><strong>Guangzhou Lanhe Electronic Technology Co., Ltd.</strong><a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a><Link href="/">Sitio principal de LANHE</Link></div></footer>
 </div>
}
