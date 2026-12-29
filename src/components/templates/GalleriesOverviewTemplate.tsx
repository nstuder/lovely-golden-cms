import type { Gallery } from '@/cms/payload-types'
import { GalleryTeaser } from '@/components/molecules'

type GalleryTeaserData = Pick<Gallery, 'id' | 'name' | 'gallery'>

/** /galerie: one teaser per gallery, showing its first image. */
export const GalleriesOverviewTemplate = ({
    galleries,
}: {
    galleries: GalleryTeaserData[]
}) => (
    <section className="container-wide">
        <h1>Galerie</h1>
        <div className="grid gap-8 md:grid-cols-2">
            {galleries.map((gallery, i) => (
                <GalleryTeaser
                    key={gallery.id}
                    href={`/galerie/${gallery.name}`}
                    title={gallery.name}
                    image={gallery.gallery?.[0]?.image}
                    priority={i === 0}
                />
            ))}
        </div>
    </section>
)
