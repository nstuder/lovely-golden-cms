import { describe, expect, it } from 'vitest'
import { internalSlug, isActivePath, isPageLink, linkHref } from './links'

describe('internalSlug', () => {
    it('returns the slug of a populated document', () => {
        expect(internalSlug({ value: { slug: '/hunde/summer' } })).toBe(
            '/hunde/summer'
        )
    })

    it('returns undefined for unpopulated or missing links', () => {
        expect(internalSlug({ value: '6512abc' })).toBeUndefined()
        expect(internalSlug({ value: { id: 'x' } })).toBeUndefined()
        expect(internalSlug({})).toBeUndefined()
        expect(internalSlug(null)).toBeUndefined()
        expect(internalSlug(undefined)).toBeUndefined()
    })
})

describe('linkHref', () => {
    const internal = { value: { slug: '/kontakt' } }

    it('uses the external URL for external links', () => {
        expect(linkHref('external', 'https://vdh.de', internal)).toBe(
            'https://vdh.de'
        )
        expect(linkHref('external', null, internal)).toBeUndefined()
    })

    it('uses the slug for internal links', () => {
        expect(linkHref('internal', 'https://vdh.de', internal)).toBe(
            '/kontakt'
        )
    })

    it('has no target without link type', () => {
        expect(linkHref(null, 'https://vdh.de', internal)).toBeUndefined()
    })
})

describe('isActivePath', () => {
    it('matches the page itself and its subpages', () => {
        expect(isActivePath('/hunde', '/hunde')).toBe(true)
        expect(isActivePath('/hunde/summer', '/hunde')).toBe(true)
        expect(isActivePath('/hunde/', '/hunde#top')).toBe(true)
        expect(isActivePath('/hundeschule', '/hunde')).toBe(false)
    })

    it('marks the home page only on /', () => {
        expect(isActivePath('/', '/')).toBe(true)
        expect(isActivePath('/hunde', '/')).toBe(false)
    })

    it('ignores external links and unknown paths', () => {
        expect(isActivePath('/hunde', 'https://vdh.de')).toBe(false)
        expect(isActivePath(null, '/hunde')).toBe(false)
        expect(isActivePath('/hunde', undefined)).toBe(false)
    })
})

describe('isPageLink', () => {
    it.each([
        '/',
        '/hunde/summer',
        '/wuerfe/f-wurf#Wurftagebuch',
        '/galerie/2014',
    ])('shows %s without reloading', (href) => {
        expect(isPageLink(href)).toBe(true)
    })

    it.each([
        'https://vdh.de',
        '//vdh.de',
        'mailto:a@b.de',
        'tel:1',
        '#inhalt',
        '/admin',
        '/api/media/file/a.pdf',
        '/media/a.jpg',
        '/sitemap.xml',
        '',
        undefined,
    ])('leaves %s to the browser', (href) => {
        expect(isPageLink(href)).toBe(false)
    })
})
