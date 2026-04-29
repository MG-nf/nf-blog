export interface BlogEntry {
    title: string,
    image: string,
    author: string,
    teaser: string,
    content: string,
    createdAt: number,
    createdAtReadable?: string,
    urlSlug?: string
}
