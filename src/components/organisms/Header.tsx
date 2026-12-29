import type {
    Configuration,
    Navigation as NavigationType,
} from '@/cms/payload-types'
import { slimImages, slimNavigation } from '@/lib/clientData'
import { HeaderCarousel } from './HeaderCarousel'
import { Navigation } from './Navigation'

type Props = {
    navigation: NavigationType
    configuration: Configuration
}

/** Navigation + header carousel (partials/header.hbs). */
export const Header = ({ navigation, configuration }: Props) => (
    <>
        <Navigation items={slimNavigation(navigation.items)} />
        <HeaderCarousel images={slimImages(configuration.images)} />
    </>
)
