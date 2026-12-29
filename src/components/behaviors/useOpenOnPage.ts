import { usePathname } from 'next/navigation'
import { useState, type MouseEvent } from 'react'

/** Open state of a menu that closes by itself when another page is shown. */
export const useOpenOnPage = () => {
    const pathname = usePathname() ?? ''
    const [openOn, setOpenOn] = useState<string>()
    return [
        openOn === pathname,
        (open: boolean) => setOpenOn(open ? pathname : undefined),
    ] as const
}

/** For the list of a menu: closes it after a click on a link, also to the current page. */
export const onLinkClick =
    (close: () => void) =>
    ({ target }: MouseEvent) => {
        if (target instanceof Element && target.closest('a')) close()
    }
