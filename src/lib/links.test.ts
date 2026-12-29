import { describe, expect, it } from 'vitest'
import { internalSlug, isActivePath, linkHref } from './links'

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
