"use server";

import { redirect } from "next/navigation";
import { stackServerApp } from "@/stack/server";
import { ensureUserExists } from "@/db/sync-user";
import db from "@/db"
import { articles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { canUserEditArticle } from "@/db/authz";

// Server actions for articles (stubs)
// TODO: Replace with real database operations when ready

export type CreateArticleInput = {
  title: string;
  content: string;
  authorId: string;
  imageUrl?: string;
};

export type UpdateArticleInput = {
  title?: string;
  content?: string;
  imageUrl?: string;
};

export async function createArticle(data: CreateArticleInput) {
  const user = await stackServerApp.getUser();
  if (!user) {
    throw new Error("❌ Unauthorized");
  }
  await ensureUserExists(user);
  // TODO: Replace with actual database call
  console.log("✨ createArticle called:", data);

  try{
  await db.insert(articles).values({
    title: data.title,
    content: data.content,
    slug: "" + Date.now(),
    published: true,
    authorId: user.id
  })} catch (e){
    console.log("insertion failed", e);
    // send to observablity plateform return { success: false, message: "Article creation failed (stub)" };
  }

  return { success: true, message: "Article create logged (stub)" };
}

export async function updateArticle(id: string, data: UpdateArticleInput) {
  const user = await stackServerApp.getUser();
  if (!user) {
    throw new Error("❌ Unauthorized");
  }

const canEdit = await canUserEditArticle(user.id, +id)
if(!canEdit){
  throw new Error("❌ Forbbidone")
}

  // await ensureUserExists(user);
  console.log("📝 updateArticle called:", { id, ...data });

  await db.update(articles).set({
    title: data.title ?? void 0,
    content: data.content ?? void 0,
  }).where(eq(articles.id, +id))

  return { success: true, message: `Article ${id} update logged (stub)` };
}

export async function deleteArticle(id: string) {
  const user = await stackServerApp.getUser();
  if (!user) {
    throw new Error("❌ Unauthorized");
  }

const canDelete = await canUserEditArticle(user.id, +id)
if(!canDelete){
  throw new Error("❌ Forbbidone")
}

  console.log("🗑️ deleteArticle called:", id);

  await db.delete(articles).where(eq(articles.id, +id))

  return { success: true, message: `Article ${id} delete logged (stub)` };
}

// Form-friendly server action: accepts FormData from a client form and calls deleteArticle
export async function deleteArticleForm(formData: FormData): Promise<void> {
  const id = formData.get("id");
  if (!id) {
    throw new Error("Missing article id");
  }

  await deleteArticle(String(id));
  // After deleting, redirect the user back to the homepage.
  redirect("/");
}
