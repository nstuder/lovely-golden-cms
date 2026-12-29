import type { Gallery as GalleryData } from '@/cms/payload-types'
import { Gallery } from '@/components/organisms'
import { slimImages } from '@/lib/clientData'

/** /galerie/<name>: one gallery. */
export const GalleryDetailTemplate = ({
    gallery,
}: {
    gallery: Pick<GalleryData, 'name' | 'gallery'>
}) => (
    <section className="container-full">
        <h1>{gallery.name}</h1>
        <Gallery images={slimImages(gallery.gallery)} priority />
    </section>
)
