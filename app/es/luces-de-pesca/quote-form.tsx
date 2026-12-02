"use client";
import { fishingLights } from "@/lib/fishingLights";
import { siteConfig } from "@/lib/site";

export default function QuoteForm() {
 return <form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg="Hola, Sara. Quisiera una cotización. Modelo: "+d.get("modelo")+". Cantidad: "+d.get("cantidad")+". Destino: "+d.get("destino")+". "+d.get("detalles");window.location.href=siteConfig.whatsappUrl+"?text="+encodeURIComponent(msg);}}>
  <label>Modelo<select name="modelo">{fishingLights.map(p=><option key={p.slug}>{p.name}</option>)}<option>Necesito asesoramiento</option></select></label><label>Cantidad<input name="cantidad" type="number" min="1" defaultValue="1" required/></label><label>Ciudad y país de destino<input name="destino" required/></label><label>Detalles de la embarcación (opcional)<textarea name="detalles" placeholder="Tensión a bordo, longitud de cable o tipo de pesca"/></label><button className="pesca-button">Continuar en WhatsApp</button>
 </form>
}
