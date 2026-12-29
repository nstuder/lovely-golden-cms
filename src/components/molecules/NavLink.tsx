import { SiteLink } from '@/components/atoms'

type Props = { label: string; href?: string; active?: boolean }

/** Link style of the main navigation (also used in dropdowns on mobile). */
export const NAV_LINK_CLASS =
    'block rounded-md px-3 py-2 font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white'

/** Highlight of the current page (or the dropdown containing it). */
export const NAV_ACTIVE_CLASS = 'bg-white/20 text-white'

/** Simple entry of the main navigation. */
export const NavLink = ({ label, href, active }: Props) => (
    <li>
        <SiteLink
            className={
                active
                    ? `${NAV_LINK_CLASS} ${NAV_ACTIVE_CLASS}`
                    : NAV_LINK_CLASS
            }
            href={href}
            aria-current={active ? 'page' : undefined}
        >
            {label}
        </SiteLink>
    </li>
)
