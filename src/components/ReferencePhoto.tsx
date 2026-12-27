import type { ReferencePhoto as ReferencePhotoData } from "@/data/service-media";

export function ReferencePhoto({ photo }: { photo: ReferencePhotoData }) {
  return (
    <figure className="reference-photo">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
      />
      <figcaption>
        <strong>{photo.title}</strong>
        <span>{photo.alt}</span>
        <a href={photo.guide} rel="noopener noreferrer">
          {photo.credit}
        </a>
        <em>Educational reference photo. This is not a Fort Mill Crawl Space job.</em>
      </figcaption>
    </figure>
  );
}
