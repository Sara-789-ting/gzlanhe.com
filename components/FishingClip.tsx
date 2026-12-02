import type { FishingClip as Clip } from "@/lib/fishingMedia";
export function FishingClip({clip}: {clip: Clip}) {
  return <figure>
    <video controls playsInline muted preload="none" aria-label={clip.caption}
      poster={"/pesca/" + clip.file + ".jpg"} src={"/pesca/" + clip.file + ".mp4"} />
    <figcaption>{clip.caption}</figcaption>
  </figure>;
}
