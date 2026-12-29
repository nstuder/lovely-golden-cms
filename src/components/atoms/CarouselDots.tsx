type Props = {
    count: number
    active: number
    onSelect: (index: number) => void
    className?: string
}

/** One dot per slide, the active one is wider. The clickable area is 24px high and wide. */
export const CarouselDots = ({ count, active, onSelect, className }: Props) => (
    <div
        className={['flex justify-center', className].filter(Boolean).join(' ')}
    >
        {Array.from({ length: count }, (_, i) => (
            <button
                key={i}
                type="button"
                onClick={() => onSelect(i)}
                aria-label={`Bild ${i + 1}`}
                aria-current={i === active}
                className="group grid h-6 min-w-6 place-items-center px-1"
            >
                <span
                    className={`block h-2 rounded-full bg-white shadow transition-all ${
                        i === active
                            ? 'w-6'
                            : 'w-2 opacity-60 group-hover:opacity-90'
                    }`}
                />
            </button>
        ))}
    </div>
)
