"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import { revalidatePath } from "next/cache";

export interface CreateInquiryInput {
  hospitalName: string;
  contactPerson: string;
  email: string;
  phone: string;
  serviceRequested: string;
  bedsCount?: string;
  city: string;
}

// 1. GET ALL INQUIRIES
export async function getInquiries() {
  try {
    await connectToDatabase();
    const docs = await Inquiry.find({}).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error("Failed to fetch inquiries from MongoDB:", error);
    return [];
  }
}

// 2. CREATE INQUIRY
export async function createInquiry(data: CreateInquiryInput) {
  try {
    await connectToDatabase();
    const count = await Inquiry.countDocuments();
    const inquiryCode = `INQ-${2042 + count}`;

    const created = await Inquiry.create({
      ...data,
      inquiryCode,
      status: "New",
    });

    revalidatePath("/admin");
    return { success: true, inquiry: JSON.parse(JSON.stringify(created)) };
  } catch (error) {
    console.error("Failed to create inquiry:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 3. UPDATE INQUIRY STATUS
export async function updateInquiryStatus(
  id: string,
  newStatus: "New" | "Contacted" | "Proposal Sent" | "Onboarding"
) {
  try {
    await connectToDatabase();
    const updated = await Inquiry.findByIdAndUpdate(
      id,
      { status: newStatus },
      { new: true }
    ).lean();

    revalidatePath("/admin");
    return { success: true, inquiry: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("Failed to update inquiry status:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 4. DELETE INQUIRY
export async function deleteInquiry(id: string) {
  try {
    await connectToDatabase();
    await Inquiry.findByIdAndDelete(id);
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete inquiry:", error);
    return { success: false, error: (error as Error).message };
  }
}
