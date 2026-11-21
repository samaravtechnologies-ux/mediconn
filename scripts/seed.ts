import dns from "dns";
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {}

import mongoose from "mongoose";
import { readFileSync } from "fs";
import { INITIAL_SERVICES, INITIAL_INQUIRIES } from "../lib/service-data";
import { ARTICLES } from "../lib/articles";
import { FAQ_GROUPS } from "../lib/faq";

// Load .env.local
const envContent = readFileSync(".env.local", "utf8");
const match = envContent.match(/MONGODB_URI=["']?([^"'\r\n]+)["']?/);
if (!match) {
  console.error("MONGODB_URI not found in .env.local");
  process.exit(1);
}
const MONGODB_URI = match[1];

async function seed() {
  console.log("Connecting to MongoDB Atlas...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB Atlas!");

  const db = mongoose.connection.db;
  if (!db) throw new Error("Database connection failed");

  // 1. Services
  const servicesColl = db.collection("services");
  await servicesColl.deleteMany({});
  const serviceDocs = INITIAL_SERVICES.map(s => ({
    ...s,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
  await servicesColl.insertMany(serviceDocs);
  console.log(`Seeded ${serviceDocs.length} Services into MongoDB!`);

  // 2. Inquiries
  const inquiriesColl = db.collection("inquiries");
  await inquiriesColl.deleteMany({});
  const inquiryDocs = INITIAL_INQUIRIES.map(inq => ({
    inquiryCode: inq.id,
    hospitalName: inq.hospitalName,
    contactPerson: inq.contactPerson,
    email: inq.email,
    phone: inq.phone,
    serviceRequested: inq.serviceRequested,
    bedsCount: inq.bedsCount,
    city: inq.city,
    status: inq.status,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
  await inquiriesColl.insertMany(inquiryDocs);
  console.log(`Seeded ${inquiryDocs.length} Hospital Inquiries into MongoDB!`);

  // 3. Articles
  const articlesColl = db.collection("articles");
  await articlesColl.deleteMany({});
  const articleDocs = ARTICLES.map(a => ({
    ...a,
    author: "Medicon Editorial Team",
    published: true,
    views: 120,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
  await articlesColl.insertMany(articleDocs);
  console.log(`Seeded ${articleDocs.length} Insight Articles into MongoDB!`);

  // 4. FAQ Groups
  const faqColl = db.collection("faqgroups");
  await faqColl.deleteMany({});
  const faqDocs = FAQ_GROUPS.map((g, idx) => ({
    slug: g.id,
    title: g.title,
    items: g.items,
    order: idx,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
  await faqColl.insertMany(faqDocs);
  console.log(`Seeded ${faqDocs.length} FAQ Groups into MongoDB!`);

  console.log("\nAll collections seeded successfully into MongoDB Atlas!");
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error("Seeding error:", err);
  process.exit(1);
});
