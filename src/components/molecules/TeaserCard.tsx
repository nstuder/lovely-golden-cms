import type { Media } from '@/cms/payload-types'
import { Image, SiteLink } from '@/components/atoms'

type Props = {
    href?: string | null
    title?: string | null
    image?: Media | string | null
    /** first card of the page: load the image right away */
    priority?: boolean
}

/** Linked image with title, used in the dog and litter overviews. */
export const TeaserCard = ({ href, title, image, priority }: Props) => (
    <SiteLink
        href={href ?? undefined}
        className="group block overflow-hidden rounded-xl bg-white/70 shadow-lg transition-shadow group-hover:shadow-2xl"
        aria-label={title ?? undefined}
    >
        <div className="overflow-hidden">
            <Image
                image={image}
                priority={priority}
                sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
                className="block w-full transition-transform duration-500 group-hover:scale-105"
            />
        </div>
        <h3 className="my-0 px-4 py-4">{title}</h3>
    </SiteLink>
)
