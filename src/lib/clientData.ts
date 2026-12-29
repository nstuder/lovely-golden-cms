import type { Media, Navigation } from '@/cms/payload-types'
import { internalSlug } from './links'

/**
 * Props of client components are sent to the browser as data, in addition to
 * the HTML. Populated CMS documents are far too big for that (the pages behind
 * the navigation alone were 490 KB on every page), so only what the components
 * really use is passed on.
 */

type NavItems = Navigation['items']
type InternalLink = { relationTo: string; value: unknown }

const slimLink = <T>(link: T): T => {
    if (!link) return link
    const slug = internalSlug(link)
    return {
        relationTo: (link as unknown as InternalLink).relationTo,
        value: slug ? { slug } : undefined,
    } as T
}

/** Navigation entries whose internal links contain nothing but the slug. */
export const slimNavigation = (items: NavItems): NavItems =>
    items?.map((item) => ({
        ...item,
        pageIntern: slimLink(item.pageIntern),
        subMenu: item.subMenu && {
            ...item.subMenu,
            items: item.subMenu.items?.map((sub) => ({
                ...sub,
                slugIntern: slimLink(sub.slugIntern),
            })),
        },
    }))

/** Only the fields the Image component renders. */
const slimMedia = (image?: Media | string | null) => {
    if (!image || typeof image !== 'object') return image
    const { id, url, alt, width, height, sizes } = image
    return {
        id,
        url,
        alt,
        width,
        height,
        sizes: Object.fromEntries(
            Object.entries(sizes ?? {}).map(([name, size]) => [
                name,
                { url: size?.url, width: size?.width },
            ])
        ),
    } as Media
}

/** Image lists (header carousel, galleries) with slim images. */
export const slimImages = <
    T extends { id?: string | null; image?: Media | string | null },
>(
    images?: T[] | null
) =>
    images?.map((item) => ({
        ...item,
        image: slimMedia(item.image) as T['image'],
    }))
