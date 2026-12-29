import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Navigation } from './Navigation'

const pathname = vi.hoisted(() => ({ current: '/' }))
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }))

describe('Navigation', () => {
    it('renders links and sub menus', () => {
        render(
            <Navigation
                items={[
                    {
                        id: '1',
                        type: 'link',
                        label: 'Startseite',
                        linkType: 'internal',
                        pageIntern: {
                            relationTo: 'pages',
                            value: { slug: '/start' } as never,
                        },
                    },
                    {
                        id: '2',
                        type: 'link',
                        label: 'VDH',
                        linkType: 'external',
                        pageExtern: 'https://vdh.de',
                    },
                    {
                        id: '3',
                        type: 'subMenu',
                        label: 'Hunde',
                        subMenu: {
                            items: [
                                {
                                    id: '4',
                                    label: 'Alle Hunde',
                                    linkType: 'external',
                                    slugExtern: '/hunde',
                                },
                            ],
                        },
                    },
                ]}
            />
        )
        expect(
            screen.getByRole('link', { name: 'Startseite' })
        ).toHaveAttribute('href', '/start')
        expect(screen.getByRole('link', { name: 'VDH' })).toHaveAttribute(
            'href',
            'https://vdh.de'
        )
        expect(
            screen.getByRole('button', { name: 'Hunde' })
        ).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Hunde' }))
        expect(
            screen.getByRole('link', { name: 'Alle Hunde' })
        ).toHaveAttribute('href', '/hunde')
    })

    it('always has the skip link, logo and toggler', () => {
        render(<Navigation items={null} />)
        expect(
            screen.getByRole('link', { name: 'Navigation überspringen' })
        ).toHaveAttribute('href', '#inhalt')
        expect(
            screen.getByRole('link', { name: 'Moments of Love Logo - Home' })
        ).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Menü' })).toBeInTheDocument()
    })

    it('opens and closes the menu on small screens', () => {
        render(<Navigation items={[]} />)
        const toggle = screen.getByRole('button', { name: 'Menü' })
        const menu = document.getElementById(
            toggle.getAttribute('aria-controls')!
        )
        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(menu).toHaveClass('hidden', 'lg:flex')
        fireEvent.click(toggle)
        expect(toggle).toHaveAttribute('aria-expanded', 'true')
        expect(menu).toHaveClass('flex')
        expect(menu).not.toHaveClass('hidden')
    })

    it('ignores entries without type', () => {
        render(
            <Navigation items={[{ id: '1', label: 'Kaputt', type: null }]} />
        )
        expect(screen.queryByText('Kaputt')).not.toBeInTheDocument()
    })

    it('highlights the current page and the dropdown containing it', () => {
        pathname.current = '/hunde/summer'
        render(
            <Navigation
                items={[
                    {
                        id: '1',
                        type: 'link',
                        label: 'Home',
                        linkType: 'external',
                        pageExtern: '/',
                    },
                    {
                        id: '2',
                        type: 'subMenu',
                        label: 'Zucht',
                        subMenu: {
                            items: [
                                {
                                    id: '3',
                                    label: 'Unsere Hunde',
                                    linkType: 'external',
                                    slugExtern: '/hunde',
                                },
                            ],
                        },
                    },
                ]}
            />
        )
        expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute(
            'aria-current'
        )
        expect(screen.getByRole('button', { name: 'Zucht' })).toHaveClass(
            'bg-white/20'
        )
        fireEvent.click(screen.getByRole('button', { name: 'Zucht' }))
        expect(
            screen.getByRole('link', { name: 'Unsere Hunde' })
        ).toHaveAttribute('aria-current', 'page')
        pathname.current = '/'
    })

    it('closes the mobile menu when another page is shown', () => {
        pathname.current = '/'
        const { rerender } = render(<Navigation items={[]} />)
        const button = screen.getByRole('button', { name: 'Menü' })
        fireEvent.click(button)
        expect(button).toHaveAttribute('aria-expanded', 'true')
        pathname.current = '/hunde'
        rerender(<Navigation items={[]} />)
        expect(button).toHaveAttribute('aria-expanded', 'false')
        pathname.current = '/'
    })
})
