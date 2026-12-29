/** Relationship value of an internal link (populated document or just its id). */
export type InternalLink = { value?: unknown } | null | undefined

/** Slug of a populated internal link, `undefined` if it isn't populated. */
export const internalSlug = (link: InternalLink): string | undefined =>
    link?.value &&
    typeof link.value === 'object' &&
    'slug' in link.value &&
    typeof link.value.slug === 'string'
        ? link.value.slug
        : undefined

/** Target of a navigation entry, depending on its `linkType`. */
export const linkHref = (
    linkType: 'internal' | 'external' | null | undefined,
    external: string | null | undefined,
    internal: InternalLink
): string | undefined => {
    if (linkType === 'external') return external ?? undefined
    if (linkType === 'internal') return internalSlug(internal)
    return undefined
}

/**
 * Whether a navigation target is the current page or one of its subpages
 * (`/hunde` is active on `/hunde/summer`). The home page only on `/`.
 */
export const isActivePath = (
    pathname: string | null | undefined,
    href: string | undefined
): boolean => {
    if (!pathname || !href || !href.startsWith('/')) return false
    const path = pathname.replace(/\/+$/, '') || '/'
    const target = href.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
    if (target === '/') return path === '/'
    return path === target || path.startsWith(`${target}/`)
}

/**
 * Whether a link leads to a page of this website, which can be shown without
 * reloading. Not: other sites, the admin, uploads and other files.
 */
export const isPageLink = (href: string | null | undefined): href is string => {
    if (!href || !/^\/(?!\/)/.test(href)) return false
    const path = href.split(/[?#]/)[0]
    return (
        !/^\/(admin|api|assets|media|live-preview)(\/|$)/.test(path) &&
        !/\.[a-z0-9]+$/i.test(path)
    )
}
