import { describe, expect, it } from 'vitest'
import { media } from '@/test/fixtures'
import { slimImages, slimNavigation } from './clientData'

describe('slimNavigation', () => {
    it('keeps only the slug of linked pages', () => {
        const page = { slug: '/zucht', content: ['long text'] }
        const items = [
            {
                id: '1',
                type: 'link',
                label: 'Zucht',
                linkType: 'internal',
                pageIntern: { relationTo: 'pages', value: page },
            },
            {
                id: '2',
                type: 'subMenu',
                label: 'Mehr',
                subMenu: {
                    items: [
                        {
                            id: '3',
                            label: 'Zucht',
                            linkType: 'internal',
                            slugIntern: { relationTo: 'pages', value: page },
                        },
                    ],
                },
            },
        ]
        const slim = slimNavigation(items as never)
        expect(slim?.[0].pageIntern?.value).toEqual({ slug: '/zucht' })
        expect(slim?.[1].subMenu?.items?.[0].slugIntern?.value).toEqual({
            slug: '/zucht',
        })
        expect(JSON.stringify(slim)).not.toContain('long text')
    })

    it('copes with a missing navigation', () => {
        expect(slimNavigation(null)).toBeUndefined()
    })
})

describe('slimImages', () => {
    it('keeps what the Image component renders', () => {
        const [item] = slimImages([
            { id: '1', image: media('summer', { filename: 'summer.jpg' }) },
        ])!
        expect(item).toMatchObject({
            id: '1',
            image: {
                url: '/api/media/file/summer.jpg',
                alt: 'Alt summer',
                width: 1200,
                sizes: { small: { width: 400 } },
            },
        })
        expect(item.image).not.toHaveProperty('filename')
    })

    it('leaves unpopulated images alone', () => {
        expect(slimImages([{ image: 'abc' }, { image: null }])).toEqual([
            { image: 'abc' },
            { image: null },
        ])
    })
})
