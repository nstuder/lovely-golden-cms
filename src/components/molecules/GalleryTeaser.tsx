import type { Media } from '@/cms/payload-types'
import { Image, SiteLink } from '@/components/atoms'

type Props = {
    href: string
    title?: string | null
    image?: Media | string | null
    /** first card of the page: load the image right away */
    priority?: boolean
}

/** Linked cover image of a gallery (gallery overview). */
export const GalleryTeaser = ({ href, title, image, priority }: Props) => (
    <SiteLink
        className="group block overflow-hidden rounded-xl bg-white/70 text-center shadow-lg transition-shadow group-hover:shadow-2xl"
        href={href}
    >
        <div className="overflow-hidden">
            <Image
                image={image}
                priority={priority}
                sizes="(min-width: 1320px) 628px, (min-width: 768px) 50vw, 100vw"
                className="block w-full transition-transform duration-500 group-hover:scale-105"
            />
        </div>
        <h2 className="my-0 px-4 py-4">{title}</h2>
    </SiteLink>
)
