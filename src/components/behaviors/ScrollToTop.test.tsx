import { render } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { requestScrollToTop } from './scrollRequest'
import { ScrollToTop } from './ScrollToTop'

const pathname = vi.hoisted(() => ({ current: '/' }))
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }))

describe('ScrollToTop', () => {
    beforeEach(() => {
        pathname.current = '/'
        window.scrollTo = vi.fn()
    })

    it('starts at the top after following a link', () => {
        const { rerender } = render(<ScrollToTop />)
        requestScrollToTop()
        pathname.current = '/hunde'
        rerender(<ScrollToTop />)
        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 0,
            behavior: 'instant',
        })
    })

    it('leaves the position to the browser for the back button', () => {
        const { rerender } = render(<ScrollToTop />)
        pathname.current = '/hunde'
        rerender(<ScrollToTop />)
        expect(window.scrollTo).not.toHaveBeenCalled()
    })
})
