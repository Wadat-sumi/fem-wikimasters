import db from '@/db'
import { articles } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function canUserEditArticle(currentUserId: string, articleId: number ) {
    const res = await db.select({
        authorId: articles.authorId
    }).from(articles).where(eq(articles.id, articleId ))

    if(!res.length){
        return false
    }

    return res[0].authorId === currentUserId
}