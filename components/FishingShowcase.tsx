import Link from "next/link";
import { fishingLights, fishingPath } from "@/lib/fishingLights";
import { modelMedia } from "@/lib/fishingMedia";

export function FishingShowcase() {
  return (
    <section id="fishing-lights" className="bg-slate-50 py-14 sm:py-20">
      <div className="section-shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-ink md:text-4xl">LED fishing lights</h2>
            <p className="mt-3 max-w-2xl text-slate-700">Explore two submersible models and a deck projector for night fishing.</p>
          </div>
          <Link className="focus-ring font-bold text-ocean underline" href={fishingPath} lang="es">Catálogo en español</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {fishingLights.map(product => {
            const media = modelMedia[product.slug];
            const href = fishingPath + "/" + product.slug;
            return <article key={product.slug} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
              <Link href={href} className="focus-ring grid place-items-center p-4"><img className="h-48 w-full object-contain" src={"/pesca/"+product.photo+".webp"} alt={media.englishName} loading="lazy"/></Link>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold text-ink"><Link href={href}>{media.englishName}</Link></h3>
                <p className="my-3 flex-1 leading-7 text-slate-700">{media.summary}</p>
                <Link className="focus-ring font-bold text-ocean underline" href={href} lang="es">Ver ficha y video</Link>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
