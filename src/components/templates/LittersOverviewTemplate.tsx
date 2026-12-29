import type { Litter } from '@/cms/payload-types'
import { TeaserCard } from '@/components/molecules'

type LitterTeaser = Pick<Litter, 'id' | 'name' | 'slug' | 'collage'>

/** /wuerfe: all litters. */
export const LittersOverviewTemplate = ({
    litters,
}: {
    litters: LitterTeaser[]
}) => (
    <section className="container-page">
        <h1>Würfe</h1>
        <div className="flex flex-wrap justify-center gap-8">
            {litters.map((litter, i) => (
                <div key={litter.id} className="w-full md:w-[calc(50%-1rem)]">
                    <TeaserCard
                        href={litter.slug}
                        title={litter.name}
                        image={litter.collage}
                        priority={i === 0}
                    />
                </div>
            ))}
        </div>
    </section>
)
