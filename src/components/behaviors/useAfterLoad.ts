import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
    window.addEventListener('load', onChange)
    return () => window.removeEventListener('load', onChange)
}

/** `true` as soon as the page and its images have loaded (`false` on the server). */
export const useAfterLoad = () =>
    useSyncExternalStore(
        subscribe,
        () => document.readyState === 'complete',
        () => false
    )
