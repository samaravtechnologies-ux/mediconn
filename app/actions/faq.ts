"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { FaqGroup, IFaqGroup } from "@/models/Faq";
import { revalidatePath } from "next/cache";

// 1. GET ALL FAQ GROUPS
export async function getFaqGroups() {
  try {
    await connectToDatabase();
    const docs = await FaqGroup.find({}).sort({ order: 1 }).lean();
    return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error("Failed to fetch FAQ groups:", error);
    return [];
  }
}

// 2. SAVE OR UPDATE AN ENTIRE FAQ GROUP
export async function saveFaqGroup(groupData: Partial<IFaqGroup>) {
  try {
    await connectToDatabase();
    const updated = await FaqGroup.findOneAndUpdate(
      { slug: groupData.slug },
      groupData,
      { upsert: true, new: true }
    ).lean();

    revalidatePath("/admin");
    revalidatePath("/faq");
    return { success: true, group: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("Failed to save FAQ group:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 3. DELETE FAQ GROUP
export async function deleteFaqGroup(slug: string) {
  try {
    await connectToDatabase();
    await FaqGroup.findOneAndDelete({ slug });
    revalidatePath("/admin");
    revalidatePath("/faq");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete FAQ group:", error);
    return { success: false, error: (error as Error).message };
  }
}
