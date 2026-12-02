"use client";

import { usePathname } from "next/navigation";
import { fishingLights, fishingPath, fishingQuote } from "@/lib/fishingLights";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function FloatingWhatsApp() {
  const path = usePathname() || "/";
  if (path === fishingPath || path.startsWith(fishingPath + "/")) {
    const product = fishingLights.find(p => path === fishingPath + "/" + p.slug);
    return <a lang="es" className="fixed bottom-3 right-3 z-50 rounded-full bg-emerald-700 px-5 py-3 font-bold text-white shadow-lg" href={fishingQuote(product?.name || "el catálogo de luces de pesca")}>WhatsApp</a>;
  }
  return (
    <WhatsAppLink
      floating source="Floating WhatsApp"
      className="focus-ring fixed bottom-0 left-0 right-0 z-50 flex min-h-14 items-center justify-center gap-2 bg-emerald-700 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] text-sm font-bold text-white shadow-lg md:bottom-6 md:left-auto md:right-6 md:w-auto md:rounded-md md:px-5"
    >
      <span>Get WhatsApp quote</span>
    </WhatsAppLink>
  );
}
