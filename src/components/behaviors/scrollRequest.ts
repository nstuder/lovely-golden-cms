let requested = false

/** Called when a link is followed: the next page starts at the top. */
export const requestScrollToTop = () => {
    requested = true
}

/** Whether the new page was opened by a link (not by the back button). */
export const takeScrollRequest = () => {
    const result = requested
    requested = false
    return result
}
