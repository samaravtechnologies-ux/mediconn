import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Service } from "@/models/Service";
import { Inquiry } from "@/models/Inquiry";
import { Article } from "@/models/Article";
import { FaqGroup } from "@/models/Faq";
import { INITIAL_SERVICES, INITIAL_INQUIRIES } from "@/lib/service-data";
import { ARTICLES } from "@/lib/articles";
import { FAQ_GROUPS } from "@/lib/faq";

/**
 * GET /api/seed
 * One-click seeder to populate MongoDB Atlas with all default Medicon Group data:
 * - 11 Services & Solutions
 * - Hospital Partner Leads
 * - 5 In-depth Healthcare Articles
 * - FAQ Categories & Answers
 */
export async function GET() {
  try {
    await connectToDatabase();

    const results: Record<string, string> = {};

    // 1. Seed Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      await Service.insertMany(INITIAL_SERVICES);
      results.services = `Seeded ${INITIAL_SERVICES.length} services`;
    } else {
      results.services = `Already contains ${serviceCount} services`;
    }

    // 2. Seed Inquiries
    const inquiryCount = await Inquiry.countDocuments();
    if (inquiryCount === 0) {
      const inquiriesToInsert = INITIAL_INQUIRIES.map((inq) => ({
        inquiryCode: inq.id,
        hospitalName: inq.hospitalName,
        contactPerson: inq.contactPerson,
        email: inq.email,
        phone: inq.phone,
        serviceRequested: inq.serviceRequested,
        bedsCount: inq.bedsCount,
        city: inq.city,
        status: inq.status,
      }));
      await Inquiry.insertMany(inquiriesToInsert);
      results.inquiries = `Seeded ${inquiriesToInsert.length} hospital inquiries`;
    } else {
      results.inquiries = `Already contains ${inquiryCount} inquiries`;
    }

    // 3. Seed Articles
    const articleCount = await Article.countDocuments();
    if (articleCount === 0) {
      await Article.insertMany(ARTICLES);
      results.articles = `Seeded ${ARTICLES.length} insight articles`;
    } else {
      results.articles = `Already contains ${articleCount} articles`;
    }

    // 4. Seed FAQs
    const faqCount = await FaqGroup.countDocuments();
    if (faqCount === 0) {
      const groupsToInsert = FAQ_GROUPS.map((g, idx) => ({
        slug: g.id,
        title: g.title,
        items: g.items,
        order: idx,
      }));
      await FaqGroup.insertMany(groupsToInsert);
      results.faqs = `Seeded ${groupsToInsert.length} FAQ groups`;
    } else {
      results.faqs = `Already contains ${faqCount} FAQ groups`;
    }

    return NextResponse.json({
      success: true,
      message: "MongoDB Atlas initialization completed successfully!",
      results,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
