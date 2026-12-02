import { modelMedia } from "@/lib/fishingMedia";
import { FishingClip } from "./FishingClip";

export function FishingProductMedia({ slug }: {slug: string}) {
  const media = modelMedia[slug];
  return <section className="pesca-product-media" aria-label="Fotos y video">
    <h2>Fotos y video</h2>
    <div className="pesca-model-media">
      <FishingClip clip={media.clip}/>
      <div className="pesca-gallery">{media.gallery.map(photo => <figure key={photo.file}>
        <a href={"/pesca/"+photo.file+".webp"}><img loading="lazy" src={"/pesca/"+photo.file+".webp"} alt={photo.caption}/></a>
        <figcaption>{photo.caption}</figcaption>
      </figure>)}</div>
    </div>
  </section>;
}
