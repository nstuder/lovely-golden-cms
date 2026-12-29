'use client'
import { usePathname } from 'next/navigation'
import { useLayoutEffect } from 'react'
import { takeScrollRequest } from './scrollRequest'

/**
 * Shows a page opened by a link from the top, as after a reload. With the back
 * button the browser restores the previous position itself.
 */
export const ScrollToTop = () => {
    const pathname = usePathname()
    useLayoutEffect(() => {
        if (takeScrollRequest())
            window.scrollTo({ top: 0, behavior: 'instant' })
    }, [pathname])
    return null
}
