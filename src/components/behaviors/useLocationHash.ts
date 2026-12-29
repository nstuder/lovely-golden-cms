'use client'
import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
}

const read = () => {
    try {
        return decodeURIComponent(window.location.hash.slice(1))
    } catch {
        return window.location.hash.slice(1)
    }
}

/** Decoded URL hash without `#`; empty while rendering on the server. */
export const useLocationHash = () =>
    useSyncExternalStore(subscribe, read, () => '')

/** Changes the hash without a new history entry and without scrolling. */
export const replaceLocationHash = (hash: string) => {
    history.replaceState(null, '', `#${encodeURIComponent(hash)}`)
    // the browser only reports changes by links
    window.dispatchEvent(new Event('hashchange'))
}
