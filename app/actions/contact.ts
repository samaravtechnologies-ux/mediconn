"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { ContactSubmission, IContactSubmission } from "@/models/ContactSubmission";
import { revalidatePath } from "next/cache";

// 1. GET ALL SUBMISSIONS
export async function getContactSubmissions() {
  try {
    await connectToDatabase();
    const docs = await ContactSubmission.find({}).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error("Failed to fetch contact submissions:", error);
    return [];
  }
}

// 2. CREATE SUBMISSION (from /contact-2 public form)
export async function createContactSubmission(data: {
  senderName: string;
  organization: string;
  email: string;
  phone: string;
  topic?: string;
  message: string;
}) {
  try {
    await connectToDatabase();
    const created = await ContactSubmission.create({
      ...data,
      status: "New",
    });
    revalidatePath("/admin");
    return { success: true, submission: JSON.parse(JSON.stringify(created)) };
  } catch (error) {
    console.error("Failed to record contact submission:", error);
    return { success: false, error: (error as Error).message };
  }
}

// 3. UPDATE STATUS
export async function updateContactStatus(id: string, status: "New" | "In Review" | "Resolved") {
  try {
    await connectToDatabase();
    const updated = await ContactSubmission.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();
    revalidatePath("/admin");
    return { success: true, submission: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("Failed to update submission status:", error);
    return { success: false, error: (error as Error).message };
  }
}
