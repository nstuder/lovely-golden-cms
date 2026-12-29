import type { Media } from '@/cms/payload-types'
import { Image } from './Image'

type Props = {
    image?: Media | string | null
    /** rendered width, see Image (default: 75% of the text page from `md` upwards, full width on mobile) */
    sizes?: string
    priority?: boolean
}

/**
 * Centered image, 75% wide from `md` upwards and full width on mobile
 * (used for uploads in rich text and the parent images of a pedigree).
 */
export const ResponsiveImage = ({
    image,
    sizes = '(min-width: 1152px) 840px, (min-width: 768px) 75vw, 100vw',
    priority,
}: Props) => (
    <Image
        image={image}
        sizes={sizes}
        priority={priority}
        className="mx-auto block w-full rounded-lg shadow-lg md:w-3/4"
    />
)
