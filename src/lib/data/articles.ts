import db from "@/db/index";
import { articles, usersSync } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getArticles() {
  const responses = await db
    .select({
      title: articles.title,
      content: articles.content,
      author: usersSync.name,
      id: articles.id,
      createdAt: articles.createdAt,
    })
    .from(articles)
    .leftJoin(usersSync, eq(articles.authorId, usersSync.id));

  return responses;
}

export async function getArticleById(id: number) {
  const responses = await db
    .select({
      title: articles.title,
      content: articles.content,
      author: usersSync.name,
      id: articles.id,
      createdAt: articles.createdAt,
      imageUrl: articles.imageUrl,
    })
    .from(articles)
    .where(eq(articles.id, id))
    .leftJoin(usersSync, eq(articles.authorId, usersSync.id));

  return responses[0] ? responses[0] : null
}
