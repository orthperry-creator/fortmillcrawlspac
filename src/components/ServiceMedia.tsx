import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ReferencePhoto } from "@/components/ReferencePhoto";
import { serviceMedia } from "@/data/service-media";

export function ServiceMedia({ slug }: { slug: string }) {
  const media = serviceMedia[slug];
  if (!media) return null;

  return (
    <div className="service-media">
      {media.comparison ? <BeforeAfterSlider comparison={media.comparison} /> : null}
      {media.photos.length > 0 ? (
        <div className="reference-photo-list">
          <h2>Educational reference photos</h2>
          <p>
            These photographs come from U.S. Department of Energy guides. They show separate
            crawl space conditions. They do not document Fort Mill Crawl Space jobs.
          </p>
          {media.photos.map((photo) => (
            <ReferencePhoto key={photo.src} photo={photo} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
