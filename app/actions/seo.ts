"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { SeoConfig, ISeoConfig } from "@/models/SeoConfig";
import { revalidatePath } from "next/cache";

// 1. GET ALL SEO CONFIGS
export async function getAllSeoConfigs() {
  try {
    await connectToDatabase();
    const docs = await SeoConfig.find({}).lean();
    return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error("Failed to fetch all SEO configs:", error);
    return [];
  }
}

// 2. GET SINGLE ROUTE SEO CONFIG
export async function getSeoConfig(route: string) {
  try {
    await connectToDatabase();
    const doc = await SeoConfig.findOne({ route }).lean();
    if (!doc) return null;
    return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error(`Failed to fetch SEO config for ${route}:`, error);
    return null;
  }
}

// 3. SAVE / UPSERT SEO CONFIG
export async function saveSeoConfig(route: string, data: Partial<ISeoConfig>) {
  try {
    await connectToDatabase();
    const updated = await SeoConfig.findOneAndUpdate(
      { route },
      { ...data, route },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    // Revalidate affected routes
    revalidatePath("/admin");
    if (route === "home") {
      revalidatePath("/");
    } else if (route === "default") {
      revalidatePath("/", "layout");
    } else {
      revalidatePath(`/${route}`);
    }

    return { success: true, config: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error(`Failed to save SEO config for ${route}:`, error);
    return { success: false, error: (error as Error).message };
  }
}

// 4. DELETE SEO CONFIG
export async function deleteSeoConfig(route: string) {
  try {
    await connectToDatabase();
    await SeoConfig.findOneAndDelete({ route });
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error(`Failed to delete SEO config for ${route}:`, error);
    return { success: false, error: (error as Error).message };
  }
}
