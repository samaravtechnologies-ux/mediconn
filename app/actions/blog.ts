"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { Article, IArticle } from "@/models/Article";
import { revalidatePath } from "next/cache";

// 1. GET ALL ARTICLES
export async function getArticles() {
  try {
    await connectToDatabase();
    const docs = await Article.find({}).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error("Failed to fetch articles:", error);
    return [];
  }
}

// 1.1 GET ARTICLE BY SLUG
export async function getArticleBySlug(slug: string) {
  try {
    await connectToDatabase();
    const doc = await Article.findOne({ slug }).lean();
    if (!doc) return null;
    return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error(`Failed to fetch article for ${slug}:`, error);
    return null;
  }
}

// 2. CREATE ARTICLE
export async function createArticle(data: Partial<IArticle>) {
  try {
    await connectToDatabase();
    const created = await Article.create(data);
    revalidatePath("/admin");
    revalidatePath("/blog");
    return { success: true, article: JSON.parse(JSON.stringify(created)) };
  } catch (error) {
    console.error("Failed to create article:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 3. UPDATE ARTICLE
export async function updateArticle(slug: string, data: Partial<IArticle>) {
  try {
    await connectToDatabase();
    const updated = await Article.findOneAndUpdate({ slug }, data, { new: true }).lean();
    revalidatePath("/admin");
    revalidatePath(`/blog/${slug}`);
    return { success: true, article: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("Failed to update article:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 4. DELETE ARTICLE
export async function deleteArticle(slug: string) {
  try {
    await connectToDatabase();
    await Article.findOneAndDelete({ slug });
    revalidatePath("/admin");
    revalidatePath("/blog");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete article:", error);
    return { success: false, error: (error as Error).message };
  }
}
