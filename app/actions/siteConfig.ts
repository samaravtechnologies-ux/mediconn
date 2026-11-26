"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { SiteConfig } from "@/models/SiteConfig";
import { revalidatePath } from "next/cache";

export async function getSiteConfig(key: "home" | "about" | "general" | "branding" | string) {
  try {
    await connectToDatabase();
    const doc = await SiteConfig.findOne({ key }).lean();
    if (!doc) return null;
    return JSON.parse(JSON.stringify(doc.data));
  } catch (error) {
    console.error(`Failed to fetch site config for ${key}:`, error);
    return null;
  }
}

export async function saveSiteConfig(key: "home" | "about" | "general" | "branding" | string, data: Record<string, any>) {
  try {
    await connectToDatabase();
    const updated = await SiteConfig.findOneAndUpdate(
      { key },
      { key, data },
      { upsert: true, new: true }
    ).lean();

    revalidatePath("/admin");
    if (key === "home") revalidatePath("/");
    if (key === "about") revalidatePath("/about-medicon");
    if (key === "branding") revalidatePath("/", "layout");

    return { success: true, data: JSON.parse(JSON.stringify(updated.data)) };
  } catch (error) {
    console.error(`Failed to save site config for ${key}:`, error);
    return { success: false, error: (error as Error).message };
  }
}
