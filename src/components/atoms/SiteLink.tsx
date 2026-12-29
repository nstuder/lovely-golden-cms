'use client'
import Link, { useLinkStatus } from 'next/link'
import type { ComponentProps } from 'react'
import { createPortal } from 'react-dom'
import { requestScrollToTop } from '@/components/behaviors/scrollRequest'
import { isPageLink } from '@/lib/links'

/** Thin bar at the top of the window while the next page is loading. */
const PendingBar = () => {
    const { pending } = useLinkStatus()
    // in <body>: the blurred navigation would otherwise be its frame
    return pending
        ? createPortal(
              <div
                  className="pending-bar"
                  role="status"
                  aria-label="Seite wird geladen"
              />,
              document.body
          )
        : null
}

const pathOf = (href: string) =>
    new URL(href, window.location.href).pathname.replace(/\/+$/, '')

/**
 * Link that shows pages of this website without reloading: header and footer
 * stay, only the content is replaced. Everything else (other sites, files,
 * mail, phone) is a normal link.
 */
export const SiteLink = ({ href, children, ...props }: ComponentProps<'a'>) => {
    if (!isPageLink(href))
        return (
            <a href={href} {...props}>
                {children}
            </a>
        )
    return (
        <Link
            {...props}
            href={href}
            // pages are rendered on request, prefetching every visible link would only load the server
            prefetch={false}
            // Next.js would scroll to the content below the header image, see ScrollToTop
            scroll={false}
            onNavigate={(event) => {
                if (pathOf(href) !== pathOf(window.location.href)) {
                    requestScrollToTop()
                    return
                }
                // same page: like the browser, go to the anchor or to the top
                const hash = new URL(href, window.location.href).hash
                if (hash) {
                    event.preventDefault()
                    window.location.hash = hash
                } else window.scrollTo({ top: 0 })
            }}
        >
            {children}
            <PendingBar />
        </Link>
    )
}
