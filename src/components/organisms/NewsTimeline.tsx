import type { News } from '@/cms/payload-types'
import { toLocalDate } from '@/lib/format'
import { ContentBlocks } from './ContentBlocks'

type NewsEntry = Pick<News, 'title' | 'publishedAt' | 'content'> & {
    id?: string | null
}

/** 75% of the timeline, which is narrower than a text page. */
const IMAGE_SIZES = '(min-width: 928px) 641px, (min-width: 768px) 75vw, 100vw'

/** News entries along a vertical line (/aktuelles and litter tabs). */
export const NewsTimeline = ({ news }: { news?: NewsEntry[] | null }) => (
    <ol className="relative mx-auto max-w-4xl border-l-2 border-plum/70 pl-4 sm:pl-10">
        {news?.map((entry, i) => (
            <li key={entry.id ?? i} className="relative my-6 sm:my-8">
                <span
                    className="absolute top-1.5 -left-[24px] size-3.5 rounded-full border-[3px] border-plum bg-white sm:-left-[51px] sm:size-5"
                    aria-hidden="true"
                />
                <article>
                    <header className="mb-2 grid grid-cols-[1fr_auto] items-start gap-x-3 text-lg sm:text-xl">
                        <strong>{entry.title}</strong>
                        <time
                            className="mt-0.5 rounded-full bg-plum-light px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-plum-dark"
                            dateTime={entry.publishedAt ?? undefined}
                        >
                            {toLocalDate(entry.publishedAt)}
                        </time>
                    </header>
                    <ContentBlocks
                        content={entry.content}
                        imageSizes={IMAGE_SIZES}
                    />
                </article>
            </li>
        ))}
    </ol>
)
