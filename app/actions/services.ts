"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { Service, IService } from "@/models/Service";
import { revalidatePath } from "next/cache";

// 1. GET ALL SERVICES
export async function getServices() {
  try {
    await connectToDatabase();
    const docs = await Service.find({}).sort({ updatedAt: -1 }).lean();
    return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error("Failed to fetch services from MongoDB:", error);
    return [];
  }
}

// 1.1 GET SERVICE BY SLUG
export async function getServiceBySlug(slug: string) {
  try {
    await connectToDatabase();
    const doc = await Service.findOne({ slug }).lean();
    if (!doc) return null;
    return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error(`Failed to fetch service for ${slug}:`, error);
    return null;
  }
}

// 2. CREATE SERVICE
export async function createService(data: Partial<IService> | any) {
  try {
    await connectToDatabase();
    const created = await Service.create(data);
    revalidatePath("/admin");
    revalidatePath("/[slug]", "page");
    return { success: true, service: JSON.parse(JSON.stringify(created)) };
  } catch (error) {
    console.error("Failed to create service:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 3. UPDATE SERVICE
export async function updateService(slug: string, data: Partial<IService> | any) {
  try {
    await connectToDatabase();
    const updated = await Service.findOneAndUpdate({ slug }, data, { new: true }).lean();
    revalidatePath("/admin");
    revalidatePath(`/${slug}`);
    return { success: true, service: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("Failed to update service:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 4. DELETE SERVICE
export async function deleteService(slug: string) {
  try {
    await connectToDatabase();
    await Service.findOneAndDelete({ slug });
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete service:", error);
    return { success: false, error: (error as Error).message };
  }
}
