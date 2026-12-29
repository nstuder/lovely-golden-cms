import { Fragment, type ReactNode } from 'react'
import type { Media } from '@/cms/payload-types'
import { ResponsiveImage, SiteLink } from '@/components/atoms'

type SlateNode = {
    text?: string
    bold?: boolean
    italic?: boolean
    code?: boolean
    underline?: boolean
    type?: string
    url?: string
    value?: Media | string
    children?: SlateNode[]
}

/**
 * Only relative, web, mail and phone links: no `javascript:` from pasted
 * content. Browsers ignore tabs/newlines in URLs, so the check does too.
 */
export const safeHref = (url?: string) => {
    if (!url) return undefined
    // eslint-disable-next-line no-control-regex
    const compact = url.replace(/[\u0000-\u0020]/g, '')
    const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(compact)
    if (!scheme) return url
    return ['http', 'https', 'mailto', 'tel'].includes(scheme[1].toLowerCase())
        ? url
        : undefined
}

const renderLeaf = (node: SlateNode): ReactNode => {
    if (node.bold) return <strong>{node.text}</strong>
    if (node.italic) return <i>{node.text}</i>
    if (node.code) return <code>{node.text}</code>
    if (node.underline) return <u>{node.text}</u>
    return node.text
}

type ImageOptions = {
    /** rendered width of uploads, see Image */
    imageSizes?: string
    /** upload to load right away (largest image at the top of a page) */
    priorityNode?: SlateNode
}

const findUpload = (nodes?: SlateNode[]): SlateNode | undefined => {
    for (const node of nodes ?? []) {
        const found = node.type === 'upload' ? node : findUpload(node.children)
        if (found) return found
    }
    return undefined
}

/** Links left over in the editor without any text can't be seen or clicked. */
const isEmpty = (node: SlateNode): boolean =>
    node.type !== 'upload' &&
    !node.text?.trim() &&
    (node.children ?? []).every(isEmpty)

const renderNodes = (
    nodes: SlateNode[] | undefined,
    options: ImageOptions
): ReactNode =>
    nodes?.map((node, i) => (
        <Fragment key={i}>{renderNode(node, options)}</Fragment>
    ))

const renderNode = (node: SlateNode, options: ImageOptions): ReactNode => {
    if (typeof node.text === 'string') {
        return node.text ? renderLeaf(node) : null
    }
    const children = renderNodes(node.children, options)
    switch (node.type) {
        case 'h1':
            return <h1>{children}</h1>
        case 'h2':
            return <h2>{children}</h2>
        case 'h3':
            return <h3>{children}</h3>
        case 'h4':
            return <h4>{children}</h4>
        case 'h5':
            return <h5>{children}</h5>
        case 'h6':
            return <h6>{children}</h6>
        case 'quote':
            return <blockquote>{children}</blockquote>
        case 'ul':
            return <ul>{children}</ul>
        case 'ol':
            return <ol>{children}</ol>
        case 'li':
            return <li>{children}</li>
        case 'indent':
            return <p>{children}</p>
        case 'link':
            return isEmpty(node) ? (
                children
            ) : (
                <SiteLink href={safeHref(node.url)}>{children}</SiteLink>
            )
        case 'upload':
            return (
                <ResponsiveImage
                    image={node.value}
                    sizes={options.imageSizes}
                    priority={node === options.priorityNode}
                />
            )
        case undefined:
            return <p>{children}</p>
        default:
            return null
    }
}

type Props = {
    content?: unknown
    imageSizes?: string
    /** content at the top of the page: load its first image right away */
    priority?: boolean
}

/** Renders Slate rich text (ritchText.hbs). */
export const RichText = ({ content, imageSizes, priority }: Props) => {
    if (!Array.isArray(content)) return null
    const nodes = content as SlateNode[]
    return (
        <div className="rich-text">
            {renderNodes(nodes, {
                imageSizes,
                priorityNode: priority ? findUpload(nodes) : undefined,
            })}
        </div>
    )
}
