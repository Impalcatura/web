import { db } from '@/lib/db'
import { url as u } from '@/lib/url'
import { MetadataRoute } from 'next'

export const dynamic = 'force-dynamic'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const sitemap = await db.getKids()
    return sitemap.flatMap(({ kid, created }) => ([{
        url: u.abs(kid).host,
        lastModified: created,
        changeFrequency: 'never',
    }, {
        url: u.abs(kid).print,
        lastModified: created,
        changeFrequency: 'never',
    }]))
}